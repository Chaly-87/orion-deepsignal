import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { detectAnomalies, volumeLiquidityRatio } from "../src/anomaly.js";
import { assessRisk } from "../src/riskGate.js";
import { decide } from "../src/decisions.js";
import { EvidenceLedger, canonicalJson, sha256Hex } from "../src/ledger.js";
import { normalizePool, normalizeTokenInfo } from "../src/coingecko.js";
import type { PoolSnapshot, TokenInfo } from "../src/types.js";

const NOW = new Date("2026-12-12T12:00:00Z");

function pool(over: Partial<PoolSnapshot> = {}): PoolSnapshot {
  return {
    poolAddress: "PoolAddr1111111111111111111111111111111111",
    name: "TEST / SOL",
    baseTokenAddress: "TokenAddr111111111111111111111111111111111",
    quoteTokenAddress: "So11111111111111111111111111111111111111112",
    dex: "raydium",
    baseTokenPriceUsd: 1,
    fdvUsd: 1_000_000,
    marketCapUsd: 900_000,
    reserveUsd: 500_000,
    volumeUsd: { m5: 100, h1: 5_000, h6: 20_000, h24: 50_000 },
    priceChangePct: { m5: 0.1, h1: 1, h6: 2, h24: 3 },
    transactionsH1: { buys: 60, sells: 40, buyers: 50, sellers: 35, uniqueTraders: 80 },
    poolCreatedAt: "2025-01-01T00:00:00Z",
    source: "top",
    ...over,
  };
}

function info(over: Partial<TokenInfo> = {}): TokenInfo {
  return {
    address: "TokenAddr111111111111111111111111111111111",
    name: "Test", symbol: "TEST", gtScore: 85,
    mintAuthority: null, freezeAuthority: null, authorityKnown: true,
    holdersCount: 5000, topHoldersPct: 12, rawAvailable: true,
    ...over,
  };
}

test("volume/liquidity ratio computes and guards zero reserve", () => {
  assert.equal(volumeLiquidityRatio(pool()), 0.01);
  assert.equal(volumeLiquidityRatio(pool({ reserveUsd: 0 })), null);
  assert.equal(volumeLiquidityRatio(pool({ volumeUsd: { m5: null, h1: null, h6: null, h24: null } })), null);
});

test("anomaly: extreme churn + young thin pool flagged high, with non-fraud wording", () => {
  const p = pool({
    reserveUsd: 4_000,
    volumeUsd: { m5: 10, h1: 13_880, h6: 20_000, h24: 20_000 },
    priceChangePct: { m5: 0, h1: -69.5, h6: -77, h24: -77 },
    poolCreatedAt: "2026-12-12T10:30:00Z",
  });
  const anomalies = detectAnomalies(p, NOW);
  const kinds = anomalies.map((a) => a.kind);
  assert.ok(kinds.includes("volume_liquidity_ratio"));
  assert.ok(kinds.includes("price_move"));
  assert.ok(kinds.includes("low_liquidity"));
  assert.ok(kinds.includes("young_pool"));
  const churn = anomalies.find((a) => a.kind === "volume_liquidity_ratio")!;
  assert.equal(churn.severity, "high");
  assert.match(churn.explanation, /not proof of fraud/);
});

test("risk gate: healthy pool scores low with full evidence", () => {
  const r = assessRisk(pool(), info(), NOW);
  assert.equal(r.riskBand, "low");
  assert.ok(r.riskScore < 20);
  assert.equal(r.evidenceCompleteness, 1);
  assert.ok(r.rules.every((x) => x.status === "PASS"));
});

test("risk gate: dangerous pool scores high/critical", () => {
  const p = pool({
    reserveUsd: 3_000,
    volumeUsd: { m5: 10, h1: 12_000, h6: 20_000, h24: 20_000 },
    priceChangePct: { m5: 0, h1: -65, h6: -70, h24: -70 },
    transactionsH1: { buys: 10, sells: 90, buyers: 8, sellers: 70, uniqueTraders: 75 },
    poolCreatedAt: "2026-12-12T11:00:00Z",
  });
  const r = assessRisk(p, info({ mintAuthority: "SomeAuthority111", gtScore: 20, topHoldersPct: 70 }), NOW);
  assert.ok(r.riskScore >= 60, `score=${r.riskScore}`);
  assert.equal(r.rules.find((x) => x.rule === "token_authorities")!.status, "FAIL");
});

test("risk gate: missing evidence is UNKNOWN, never PASS", () => {
  const p = pool({ reserveUsd: null, poolCreatedAt: null });
  const r = assessRisk(p, null, NOW);
  assert.equal(r.rules.find((x) => x.rule === "liquidity_depth")!.status, "UNKNOWN");
  assert.equal(r.rules.find((x) => x.rule === "token_authorities")!.status, "UNKNOWN");
  assert.ok(r.evidenceCompleteness < 1);
});

test("decision: authority FAIL forces AVOID; healthy quiet pool is WATCH", () => {
  const bad = assessRisk(pool(), info({ freezeAuthority: "Auth111" }), NOW);
  assert.equal(decide(pool(), bad, info({ freezeAuthority: "Auth111" })).decision, "AVOID");
  const good = assessRisk(pool(), info(), NOW);
  assert.equal(decide(pool(), good, info()).decision, "WATCH");
});

test("decision: signal with evidence yields INVESTIGATE and hypotheses; insufficient-evidence section always present", () => {
  const p = pool({ volumeUsd: { m5: 10, h1: 600_000, h6: 900_000, h24: 1_200_000 } });
  const r = assessRisk(p, info(), NOW);
  const d = decide(p, r, info());
  assert.equal(d.decision, "INVESTIGATE");
  assert.ok(d.hypotheses.length >= 1);
  assert.ok(d.insufficientEvidence.some((s) => s.includes("OHLCV")));
});

test("decision: refuses INVESTIGATE when evidence completeness < 0.5", () => {
  const p = pool({
    reserveUsd: null, poolCreatedAt: null,
    volumeUsd: { m5: null, h1: 100_000, h6: null, h24: null },
    priceChangePct: { m5: null, h1: 30, h6: null, h24: null },
    transactionsH1: { buys: null, sells: null, buyers: null, sellers: null, uniqueTraders: null },
  });
  const r = assessRisk(p, null, NOW);
  assert.ok(r.evidenceCompleteness < 0.5);
  assert.notEqual(decide(p, r, null).decision, "INVESTIGATE");
});

test("ledger: hash is reproducible and tamper-evident", async () => {
  const dir = await mkdtemp(join(tmpdir(), "deepsignal-ledger-"));
  const ledger = new EvidenceLedger(dir);
  await ledger.init();
  const payload = { b: 2, a: [1, 2, 3] };
  const entry = await ledger.record({ cycleId: "c1", endpoint: "GET /x", transport: "coingecko-mcp-keyless", methodology: "test", payload });
  assert.equal(entry.sha256, sha256Hex(canonicalJson(payload)));
  assert.equal(canonicalJson({ a: 1, b: 2 }), canonicalJson({ b: 2, a: 1 }));
  assert.ok(ledger.verify(entry));
  const tampered = { ...entry, payload: { b: 999, a: [1, 2, 3] } };
  assert.equal(ledger.verify(tampered), false);
  // persistence: fresh instance reloads
  const ledger2 = new EvidenceLedger(dir);
  await ledger2.init();
  assert.equal(ledger2.all().length, 1);
});

test("normalizePool maps JSON:API pool; normalizeTokenInfo keeps unknown authorities unknown", () => {
  const p = normalizePool({
    attributes: { address: "P1", name: "X / SOL", reserve_in_usd: "1234.5", volume_usd: { h1: "500" }, price_change_percentage: { h1: "-5" }, pool_created_at: "2026-01-01T00:00:00Z" },
    relationships: { base_token: { data: { id: "solana_TOK1" } }, dex: { data: { id: "orca" } } },
  }, "trending");
  assert.ok(p);
  assert.equal(p!.reserveUsd, 1234.5);
  assert.equal(p!.baseTokenAddress, "TOK1");
  assert.equal(p!.dex, "orca");

  const unknown = normalizeTokenInfo("TOK1", { data: { attributes: { name: "X", gt_score: 55 } } });
  assert.equal(unknown.authorityKnown, false);
  const known = normalizeTokenInfo("TOK1", { data: { attributes: { mint_authority: "no", freeze_authority: "F1", gt_score: 55, holders: { count: 238, distribution_percentage: { top_10: "62.9588" } } } } });
  assert.equal(known.authorityKnown, true);
  assert.equal(known.mintAuthority, null); // "no" = revoked
  assert.equal(known.freezeAuthority, "F1");
  assert.equal(known.holdersCount, 238);
  assert.equal(known.topHoldersPct, 62.9588);
});
