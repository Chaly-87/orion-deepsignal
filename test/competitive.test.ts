import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildFingerprint, fingerprintDistance } from "../src/fingerprint.js";
import { assessConfidence } from "../src/confidence.js";
import { assessRisk } from "../src/riskGate.js";
import { buildBrief } from "../src/decisions.js";
import { PaperLab, estimateSlippagePct, evaluatePaperDecision, summarizePaper } from "../src/paperLab.js";
import { ActivityMonitor } from "../src/activity.js";
import { investigate, investigationTrigger } from "../src/investigation.js";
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

test("fingerprint: 8 dimensions, signature, composite; missing dims stay null", () => {
  const fp = buildFingerprint(pool(), info(), NOW);
  assert.equal(fp.dimensions.length, 8);
  assert.equal(fp.availableDimensions, 8);
  assert.ok(fp.compositeRisk !== null && fp.compositeRisk < 30);
  assert.match(fp.signature, /^L\d\d-C\d\d-V\d\d-A\d\d-X\d\d-S\d\d-U\d\d-F\d\d$/);

  const fpMissing = buildFingerprint(pool({ reserveUsd: null }), null, NOW);
  assert.equal(fpMissing.dimensions.find((d) => d.key === "liquidity")!.risk, null);
  assert.equal(fpMissing.dimensions.find((d) => d.key === "concentration")!.available, false);
  assert.match(fpMissing.signature, /L--/);
});

test("fingerprint: dangerous pool has high composite; distance is symmetric and zero for self", () => {
  const bad = buildFingerprint(pool({
    reserveUsd: 3_000,
    volumeUsd: { m5: 10, h1: 12_000, h6: 20_000, h24: 20_000 },
    priceChangePct: { m5: 0, h1: -65, h6: -70, h24: -70 },
    poolCreatedAt: "2026-12-12T11:00:00Z",
  }), info({ mintAuthority: "Auth", topHoldersPct: 75 }), NOW);
  assert.ok(bad.compositeRisk! >= 70, `composite=${bad.compositeRisk}`);
  assert.equal(bad.dimensions.find((d) => d.key === "authority")!.risk, 100);
  const good = buildFingerprint(pool(), info(), NOW);
  assert.equal(fingerprintDistance(good, good), 0);
  assert.equal(fingerprintDistance(good, bad), fingerprintDistance(bad, good));
  assert.ok(fingerprintDistance(good, bad)! > 30);
});

test("confidence: full evidence scores high; empty evidence is refused", () => {
  const risk = assessRisk(pool(), info(), NOW);
  const conf = assessConfidence(pool(), info(), risk, 4);
  assert.ok(conf.score >= 75, `score=${conf.score}`);
  assert.equal(conf.band, "high");
  assert.equal(conf.conclusionsRefused, false);

  const emptyPool = pool({
    reserveUsd: null, fdvUsd: null, baseTokenPriceUsd: null, poolCreatedAt: null,
    volumeUsd: { m5: null, h1: null, h6: null, h24: null },
    priceChangePct: { m5: null, h1: null, h6: null, h24: null },
    transactionsH1: { buys: null, sells: null, buyers: null, sellers: null, uniqueTraders: null },
  });
  const risk2 = assessRisk(emptyPool, null, NOW);
  const conf2 = assessConfidence(emptyPool, null, risk2, 0);
  assert.equal(conf2.conclusionsRefused, true);
  assert.equal(conf2.band, "refused");
  assert.ok(conf2.missingData.length >= 5);
});

test("confidence refusal overrides INVESTIGATE in brief", () => {
  const p = pool({
    reserveUsd: null, fdvUsd: null, poolCreatedAt: null,
    volumeUsd: { m5: null, h1: 100_000, h6: null, h24: null },
    priceChangePct: { m5: null, h1: 30, h6: null, h24: null },
    transactionsH1: { buys: null, sells: null, buyers: null, sellers: null, uniqueTraders: null },
  });
  const brief = buildBrief({ cycleId: "cT", pool: p, info: null, risk: assessRisk(p, null, NOW), ledgerRefs: [] });
  assert.notEqual(brief.decision, "INVESTIGATE");
  assert.ok(brief.fingerprint.signature.length > 0);
  assert.ok(brief.confidence.score >= 0 && brief.confidence.score <= 100);
});

test("paper lab: slippage model, evaluation outcomes, summary", async () => {
  assert.equal(estimateSlippagePct(100, null), null);
  const slipThin = estimateSlippagePct(100, 4_000)!;
  const slipDeep = estimateSlippagePct(100, 1_000_000)!;
  assert.ok(slipThin > slipDeep * 10, `${slipThin} vs ${slipDeep}`);

  const dir = await mkdtemp(join(tmpdir(), "deepsignal-paper-"));
  const lab = new PaperLab(dir);
  await lab.init();
  const brief = buildBrief({ cycleId: "c1", pool: pool(), info: info(), risk: assessRisk(pool(), info(), NOW), ledgerRefs: ["led_x"] });
  const rec = await lab.recordFromBrief(brief);
  assert.equal(rec.status, "open");
  assert.equal(rec.entryPriceUsd, 1);

  // price rises 20% next cycle -> INVESTIGATE/WATCH outcome logic
  const later = pool({ baseTokenPriceUsd: 1.2 });
  const evaluated = evaluatePaperDecision({ ...rec, decision: "INVESTIGATE" }, later, NOW);
  assert.equal(evaluated.evaluation!.grossReturnPct, 20);
  assert.equal(evaluated.evaluation!.outcome, "profitable_sim");
  assert.ok(evaluated.evaluation!.netReturnPct! < 20); // costs deducted

  const avoidEval = evaluatePaperDecision({ ...rec, decision: "AVOID" }, pool({ baseTokenPriceUsd: 0.5 }), NOW);
  assert.equal(avoidEval.evaluation!.outcome, "avoided_loss");

  const inconclusive = evaluatePaperDecision(rec, undefined, NOW);
  assert.equal(inconclusive.evaluation!.outcome, "inconclusive");

  const evals = await lab.evaluateOpen(new Map([[pool().poolAddress, later]]), "c2");
  assert.equal(evals.length, 1);
  const summary = summarizePaper(lab.all());
  assert.equal(summary.totalDecisions, 1);
  assert.equal(summary.evaluated, 1);

  // persistence
  const lab2 = new PaperLab(dir);
  await lab2.init();
  assert.equal(lab2.all().length, 1);
  assert.equal(lab2.all()[0].status, "evaluated");
});

test("activity monitor: structured events persist with timestamps", async () => {
  const dir = await mkdtemp(join(tmpdir(), "deepsignal-activity-"));
  const mon = new ActivityMonitor(dir);
  await mon.init();
  await mon.log({ cycleId: "c1", phase: "discovery", action: "pools_fetched", detail: "59 pools", status: "ok", durationMs: 120, refs: ["led_1"] });
  const out = await mon.timed({ cycleId: "c1", phase: "risk", action: "risk_assessed", detail: "15 briefs" }, async () => 42);
  assert.equal(out, 42);
  const events = mon.byCycle("c1");
  assert.equal(events.length, 2);
  assert.ok(events.every((e) => e.timestampUtc && e.id.startsWith("act_")));
  const mon2 = new ActivityMonitor(dir);
  await mon2.init();
  assert.equal(mon2.all().length, 2);
});

test("investigation: high anomaly triggers; crossed hypotheses with verdicts", () => {
  const p = pool({
    reserveUsd: 4_000,
    volumeUsd: { m5: 900, h1: 13_880, h6: 20_000, h24: 20_000 },
    priceChangePct: { m5: -1, h1: -69.5, h6: -77, h24: -77 },
    transactionsH1: { buys: 500, sells: 600, buyers: 20, sellers: 25, uniqueTraders: 30 },
    poolCreatedAt: "2026-12-12T10:30:00Z",
  });
  const brief = buildBrief({ cycleId: "cT", pool: p, info: info({ topHoldersPct: 63 }), risk: assessRisk(p, info({ topHoldersPct: 63 }), NOW), ledgerRefs: ["led_1"] });
  assert.ok(investigationTrigger(brief));
  const sibling = pool({ poolAddress: "SiblingPool1111111111111111111111111111111", name: "TEST / USDC", dex: "orca", baseTokenPriceUsd: 1.1 });
  const inv = investigate(brief, [p, sibling]);
  assert.equal(inv.status, "completed");
  assert.ok(inv.findings.length >= 2);
  assert.ok(inv.crossChecks.some((c) => c.includes("Cross-pool")));
  assert.equal(inv.hypotheses.length, 3);
  const churn = inv.hypotheses[0];
  assert.ok(churn.supporting.length >= 1); // low breadth + acceleration
  assert.ok(inv.nextActions.length >= 3);

  const quiet = buildBrief({ cycleId: "cT", pool: pool(), info: info(), risk: assessRisk(pool(), info(), NOW), ledgerRefs: [] });
  assert.equal(investigationTrigger(quiet), null);
});
