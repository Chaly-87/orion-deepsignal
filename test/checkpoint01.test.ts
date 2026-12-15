/**
 * Checkpoint 01 tests — persistence, independent verification,
 * anti-look-ahead Paper Lab, and API recovery (retry/backoff).
 * All offline: network behaviour is exercised via injected failures.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { EvidenceLedger } from "../src/ledger.js";
import { PaperLab, estimateSlippagePct } from "../src/paperLab.js";
import { withRetry } from "../src/coingecko.js";
import type { PaperDecision, PoolSnapshot } from "../src/types.js";

const run = promisify(execFile);
const VERIFIER = join(process.cwd(), "scripts/verify-ledger.mjs");

async function tmpDir(): Promise<string> {
  return mkdtemp(join(tmpdir(), "deepsignal-cp01-"));
}

function pool(address: string, price: number, reserve = 100_000): PoolSnapshot {
  return {
    poolAddress: address, name: "TST / SOL", baseTokenAddress: "tok", quoteTokenAddress: "sol",
    dex: "raydium", baseTokenPriceUsd: price, fdvUsd: 1_000_000, marketCapUsd: 1_000_000,
    reserveUsd: reserve,
    volumeUsd: { m5: 100, h1: 1000, h6: 5000, h24: 20000 },
    priceChangePct: { m5: 0, h1: 1, h6: 2, h24: 3 },
    transactionsH1: { buys: 10, sells: 9, buyers: 8, sellers: 7, uniqueTraders: 15 },
    poolCreatedAt: "2026-01-01T00:00:00Z", source: "top",
  };
}

// ---------- (1) Ledger persistence across process restart ----------

test("checkpoint01: ledger survives restart — entries, hashes and appends preserved", async () => {
  const dir = await tmpDir();
  const first = new EvidenceLedger(dir);
  await first.init();
  const e1 = await first.record({ cycleId: "cycle_a", endpoint: "GET /onchain/networks/solana/trending_pools?duration=1h", transport: "coingecko-mcp-keyless", methodology: "test methodology long enough to be auditable", payload: { data: [1, 2, 3] } });
  const e2 = await first.record({ cycleId: "cycle_a", endpoint: "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc", transport: "coingecko-mcp-keyless", methodology: "test methodology long enough to be auditable", payload: { data: [{ id: "x" }] } });

  // Simulate a process restart: brand-new instance over the same directory.
  const restarted = new EvidenceLedger(dir);
  await restarted.init();
  const all = restarted.all();
  assert.equal(all.length, 2, "both entries reloaded after restart");
  assert.deepEqual(all.map((e) => e.id), [e1.id, e2.id]);
  assert.deepEqual(all.map((e) => e.sha256), [e1.sha256, e2.sha256], "hashes identical after restart");
  for (const e of all) assert.ok(restarted.verify(e), `entry ${e.id} verifies after restart`);

  // Appending after restart must not clobber history.
  const e3 = await restarted.record({ cycleId: "cycle_b", endpoint: "GET /onchain/networks/solana/new_pools", transport: "geckoterminal-rest-public", methodology: "test methodology long enough to be auditable", payload: { ok: true } });
  const third = new EvidenceLedger(dir);
  await third.init();
  assert.equal(third.all().length, 3);
  assert.equal(third.byCycle("cycle_a").length, 2);
  assert.ok(third.verify(e3));
});

// ---------- (2) Independent verifier ----------

test("checkpoint01: independent verifier accepts a sound ledger and rejects a tampered one", async () => {
  const dir = await tmpDir();
  const ledger = new EvidenceLedger(dir);
  await ledger.init();
  await ledger.record({ cycleId: "cycle_v", endpoint: "GET /onchain/networks/solana/trending_pools?duration=1h", transport: "coingecko-mcp-keyless", methodology: "independent verifier test methodology, auditable", payload: { data: [{ price: "1.23" }] } });
  const file = join(dir, "ledger.jsonl");

  const ok = await run("node", [VERIFIER, file]);
  assert.match(ok.stdout, /RESULT: VALID/);

  // Tamper: change a payload value without updating the hash.
  const text = await readFile(file, "utf8");
  const tampered = text.replace('"1.23"', '"9.99"');
  assert.notEqual(tampered, text);
  const badFile = join(dir, "ledger-tampered.jsonl");
  await writeFile(badFile, tampered, "utf8");
  await assert.rejects(run("node", [VERIFIER, badFile]), (err: { stdout?: string; code?: number }) => {
    assert.equal(err.code, 1);
    assert.match(err.stdout ?? "", /SHA-256 MISMATCH/);
    assert.match(err.stdout ?? "", /RESULT: INVALID/);
    return true;
  });

  // Provenance tamper: strip the methodology — verifier must flag origin fields.
  const rec = JSON.parse(text.trim());
  rec.methodology = "";
  const badProv = join(dir, "ledger-badprov.jsonl");
  await writeFile(badProv, JSON.stringify(rec) + "\n", "utf8");
  await assert.rejects(run("node", [VERIFIER, badProv]), (err: { stdout?: string }) => {
    assert.match(err.stdout ?? "", /methodology missing/);
    return true;
  });
});

// ---------- (3) Paper Lab anti-look-ahead ----------

function paperRecord(over: Partial<PaperDecision>): PaperDecision {
  return {
    id: "paper_test_1", cycleId: "cycle_t0", timestampUtc: "2026-12-12T10:00:00.000Z",
    poolAddress: "POOL1", poolName: "TST / SOL", decision: "INVESTIGATE",
    entryPriceUsd: 1.0, reserveUsd: 100_000, riskScore: 40, confidenceScore: 90,
    hypotheticalNotionalUsd: 100, status: "open", evaluation: null,
    disclaimer: "paper", ...over,
  };
}

test("checkpoint01: paper lab — entry frozen at decision time, exit only from later data, costs deducted", async () => {
  const dir = await tmpDir();
  const decision = paperRecord({});
  await writeFile(join(dir, "paper-lab.jsonl"), JSON.stringify(decision) + "\n", "utf8");

  const lab = new PaperLab(dir);
  await lab.init();

  // Later market state: price doubled. Evaluation must use the FROZEN entry
  // ($1.00 from decision time), not any later price, as its base.
  const laterPools = new Map([["POOL1", pool("POOL1", 2.0)]]);
  const evaluated = await lab.evaluateOpen(laterPools, "cycle_t1");
  assert.equal(evaluated.length, 1);
  const ev = evaluated[0];
  assert.equal(ev.entryPriceUsd, 1.0, "entry price frozen — later data cannot rewrite it");
  assert.equal(ev.riskScore, 40, "decision-time risk frozen");
  assert.ok(Date.parse(ev.evaluation!.evaluatedAtUtc) > Date.parse(ev.timestampUtc), "evaluation strictly after decision");
  assert.equal(ev.evaluation!.grossReturnPct, 100);
  const slippage = estimateSlippagePct(100, 100_000)!;
  assert.equal(ev.evaluation!.estimatedSwapFeePct, 0.5, "round-trip fees 0.25% x2 deducted");
  assert.equal(ev.evaluation!.estimatedSlippagePct, slippage);
  assert.equal(ev.evaluation!.netReturnPct, Number((100 - 0.5 - slippage).toFixed(3)), "net = gross - fees - slippage");
  assert.equal(ev.evaluation!.outcome, "profitable_sim");

  // The stored decision record on disk still carries the original entry:
  // evaluation appends a superseding record, it never edits history in place.
  const lines = (await readFile(join(dir, "paper-lab.jsonl"), "utf8")).trim().split("\n");
  assert.equal(lines.length, 2);
  assert.equal(JSON.parse(lines[0]).entryPriceUsd, 1.0);
  assert.equal(JSON.parse(lines[0]).evaluation, null, "original decision line untouched");
});

test("checkpoint01: paper lab — same-cycle and future-dated decisions are never evaluated (no look-ahead)", async () => {
  const dir = await tmpDir();
  const sameCycle = paperRecord({ id: "paper_same", cycleId: "cycle_t1" });
  const future = paperRecord({ id: "paper_future", cycleId: "cycle_t0", timestampUtc: new Date(Date.now() + 3_600_000).toISOString() });
  await writeFile(join(dir, "paper-lab.jsonl"), [sameCycle, future].map((r) => JSON.stringify(r)).join("\n") + "\n", "utf8");

  const lab = new PaperLab(dir);
  await lab.init();
  const evaluated = await lab.evaluateOpen(new Map([["POOL1", pool("POOL1", 5.0)]]), "cycle_t1");
  assert.equal(evaluated.length, 0, "neither same-cycle nor future-dated decisions may be evaluated");
  assert.ok(lab.all().every((r) => r.status === "open"));
});

test("checkpoint01: paper lab — missing exit price yields inconclusive, never a fabricated return", async () => {
  const dir = await tmpDir();
  await writeFile(join(dir, "paper-lab.jsonl"), JSON.stringify(paperRecord({})) + "\n", "utf8");
  const lab = new PaperLab(dir);
  await lab.init();
  const evaluated = await lab.evaluateOpen(new Map(), "cycle_t1"); // pool vanished
  assert.equal(evaluated.length, 1);
  assert.equal(evaluated[0].evaluation!.outcome, "inconclusive");
  assert.equal(evaluated[0].evaluation!.netReturnPct, null);
});

// ---------- (4) Retry / backoff recovery ----------

test("checkpoint01: withRetry recovers from transient failures with backoff", async () => {
  let calls = 0;
  const retries: number[] = [];
  const result = await withRetry(async () => {
    calls++;
    if (calls < 3) throw new Error("transient network failure");
    return "ok";
  }, { attempts: 3, baseDelayMs: 10, maxDelayMs: 50 }, (attempt) => retries.push(attempt));
  assert.equal(result, "ok");
  assert.equal(calls, 3);
  assert.deepEqual(retries, [1, 2]);
});

test("checkpoint01: withRetry does not retry non-transient errors and gives up after the policy", async () => {
  let calls = 0;
  const fatal = Object.assign(new Error("HTTP 400"), { retryable: false });
  await assert.rejects(withRetry(async () => { calls++; throw fatal; }, { attempts: 3, baseDelayMs: 1, maxDelayMs: 2 }));
  assert.equal(calls, 1, "non-transient error fails immediately");

  calls = 0;
  await assert.rejects(withRetry(async () => { calls++; throw new Error("still down"); }, { attempts: 3, baseDelayMs: 1, maxDelayMs: 2 }));
  assert.equal(calls, 3, "exhausts exactly the configured attempts before throwing (fallback then engages)");
});
