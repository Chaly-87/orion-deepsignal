import { test } from "node:test";
import assert from "node:assert/strict";
import { assessConfidence, STANDING_LIMITATIONS } from "../src/confidence.js";
import { assessRisk } from "../src/riskGate.js";
import { buildBrief } from "../src/decisions.js";
import type { PoolSnapshot, TokenInfo } from "../src/types.js";

// Directiva 026 P5 — Confidence Engine anti-absolute-confidence caps.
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
const conf = (p: PoolSnapshot, i: TokenInfo | null, ledger = 4) =>
  assessConfidence(p, i, assessRisk(p, i, NOW), ledger);

test("026-P5: full evidence never claims absolute confidence; high only with explicit caveat", () => {
  const c = conf(pool(), info());
  assert.ok(c.score <= 89, `score=${c.score} must be capped below absolute`);
  assert.equal(c.band, "high");
  assert.equal(c.relevantGaps.length, 0);
  assert.ok(c.caveat.length > 0, "high band must carry an explicit caveat");
  assert.match(c.caveat, /CAVEAT/i);
  for (const s of STANDING_LIMITATIONS) assert.ok(c.caveat.includes(s), `caveat must name: ${s}`);
  assert.ok(c.rawScore >= c.score);
});

test("026-P5: relevant gap (holder concentration unavailable) blocks high band", () => {
  const c = conf(pool(), info({ topHoldersPct: null }));
  assert.ok(c.relevantGaps.some((g) => g.includes("holder concentration")));
  assert.ok(c.score <= 74, `score=${c.score}`);
  assert.notEqual(c.band, "high");
  assert.ok(c.caveat.length > 0);
});

test("026-P5: unverified authority blocks high band", () => {
  const c = conf(pool(), info({ authorityKnown: false }));
  assert.ok(c.score <= 74, `score=${c.score}`);
  assert.notEqual(c.band, "high");
});

test("026-P5: missing core pool field caps at 69 and blocks high", () => {
  const c = conf(pool({ fdvUsd: null }), info());
  assert.ok(c.score <= 69, `score=${c.score}`);
  assert.notEqual(c.band, "high");
  assert.ok(c.relevantGaps.some((g) => g.includes("fdv_usd")));
});

test("026-P5: no token enrichment caps at 64", () => {
  const c = conf(pool(), null);
  assert.ok(c.score <= 64, `score=${c.score}`);
  assert.notEqual(c.band, "high");
});

test("026-P5: no ledger backing is a relevant gap and caps below high", () => {
  const c = conf(pool(), info(), 0);
  assert.ok(c.relevantGaps.some((g) => g.includes("ledger")));
  assert.ok(c.score <= 74, `score=${c.score}`);
  assert.notEqual(c.band, "high");
});

test("026-P5: 3+ relevant gaps cap at 59", () => {
  const c = conf(pool({ fdvUsd: null, baseTokenPriceUsd: null }), info({ topHoldersPct: null, gtScore: null }));
  assert.ok(c.relevantGaps.length >= 3, `gaps=${c.relevantGaps.length}`);
  assert.ok(c.score <= 59, `score=${c.score}`);
  assert.ok(c.band === "medium" || c.band === "low" || c.band === "refused");
});

test("026-P5: invariants hold across evidence combinations", () => {
  const variants: Array<[PoolSnapshot, TokenInfo | null, number]> = [
    [pool(), info(), 4],
    [pool(), info({ holdersCount: null }), 4],
    [pool({ reserveUsd: null }), info(), 2],
    [pool({ priceChangePct: { m5: null, h1: 5, h6: null, h24: null } }), info(), 4],
    [pool({ transactionsH1: { buys: 10, sells: 5, buyers: null, sellers: null, uniqueTraders: null } }), info(), 4],
    [pool(), info({ rawAvailable: false }), 4],
    [pool({ poolCreatedAt: null, volumeUsd: { m5: null, h1: null, h6: null, h24: 1000 } }), null, 0],
  ];
  for (const [p, i, l] of variants) {
    const c = conf(p, i, l);
    assert.ok(c.score <= c.cap, `score ${c.score} > cap ${c.cap}`);
    assert.ok(c.score <= c.rawScore);
    if (c.missingData.length > 0) assert.ok(c.score < 100, "gaps present but absolute score claimed");
    if (c.relevantGaps.length > 0) {
      assert.notEqual(c.band, "high", `high band with gaps: ${c.relevantGaps.join("; ")}`);
      assert.ok(c.score <= 74);
    }
    if (c.band === "high") {
      assert.equal(c.relevantGaps.length, 0);
      assert.ok(c.caveat.length > 0, "high without explicit caveat");
    }
    if (c.missingData.length > 0) assert.ok(c.caveat.length > 0, "gaps without caveat");
  }
});

test("026-P5: brief conclusion carries the caveat (high never presented bare)", () => {
  const brief = buildBrief({ cycleId: "c026", pool: pool(), info: info(), risk: assessRisk(pool(), info(), NOW), ledgerRefs: ["led_1", "led_2", "led_3", "led_4"] });
  assert.equal(brief.confidence.band, "high");
  assert.ok(brief.insufficientEvidence.some((s) => /CAVEAT/i.test(s)), "brief must surface the caveat next to the conclusion");
  assert.ok(brief.confidence.score < 100);
});
