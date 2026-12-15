import { appendFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Brief, DecisionAction, PaperDecision, PaperSummary, PoolSnapshot } from "./types.js";

export const PAPER_DISCLAIMER =
  "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance.";

const SWAP_FEE_PCT = 0.25; // typical Solana AMM swap fee assumption, declared

/** Constant-product price-impact estimate for a notional vs pool reserve.
 *  One side of the pool ≈ reserve/2. Impact ≈ n / (side + n). Round trip. */
export function estimateSlippagePct(notionalUsd: number, reserveUsd: number | null): number | null {
  if (reserveUsd === null || reserveUsd <= 0) return null;
  const side = reserveUsd / 2;
  const oneWay = (notionalUsd / (side + notionalUsd)) * 100;
  return Number((oneWay * 2).toFixed(3));
}

export function evaluatePaperDecision(d: PaperDecision, current: PoolSnapshot | undefined, now = new Date()): PaperDecision {
  if (!current || d.entryPriceUsd === null || d.entryPriceUsd <= 0 || current.baseTokenPriceUsd === null) {
    return {
      ...d,
      status: "evaluated",
      evaluation: {
        evaluatedAtUtc: now.toISOString(),
        exitPriceUsd: current?.baseTokenPriceUsd ?? null,
        grossReturnPct: null,
        estimatedSwapFeePct: SWAP_FEE_PCT * 2,
        estimatedSlippagePct: estimateSlippagePct(d.hypotheticalNotionalUsd, d.reserveUsd),
        netReturnPct: null,
        outcome: "inconclusive",
        note: "Pool or price unavailable at evaluation time — outcome cannot be determined; recorded honestly as inconclusive.",
      },
    };
  }
  const gross = ((current.baseTokenPriceUsd - d.entryPriceUsd) / d.entryPriceUsd) * 100;
  const slippage = estimateSlippagePct(d.hypotheticalNotionalUsd, d.reserveUsd);
  const fees = SWAP_FEE_PCT * 2;
  const net = slippage === null ? null : Number((gross - fees - slippage).toFixed(3));
  let outcome: PaperDecision["evaluation"] extends { outcome: infer O } | null ? O : never;
  if (d.decision === "INVESTIGATE") outcome = net !== null && net > 0 ? "profitable_sim" : "losing_sim";
  else if (d.decision === "AVOID") outcome = gross < 0 ? "avoided_loss" : "missed_gain";
  else outcome = gross > 5 ? "missed_gain" : gross < -5 ? "avoided_loss" : "inconclusive";
  return {
    ...d,
    status: "evaluated",
    evaluation: {
      evaluatedAtUtc: now.toISOString(),
      exitPriceUsd: current.baseTokenPriceUsd,
      grossReturnPct: Number(gross.toFixed(3)),
      estimatedSwapFeePct: fees,
      estimatedSlippagePct: slippage,
      netReturnPct: net,
      outcome,
      note: `Paper ${d.decision}: entry $${d.entryPriceUsd} -> $${current.baseTokenPriceUsd}; gross ${gross.toFixed(2)}%, fees ~${fees}%, slippage ~${slippage ?? "n/a"}% on $${d.hypotheticalNotionalUsd} notional vs reserve $${d.reserveUsd ?? "n/a"}.`,
    },
  };
}

export function summarizePaper(records: PaperDecision[]): PaperSummary {
  const evaluated = records.filter((r) => r.status === "evaluated" && r.evaluation);
  const byDecision: Record<DecisionAction, number> = { INVESTIGATE: 0, WATCH: 0, AVOID: 0 };
  for (const r of records) byDecision[r.decision]++;
  const inv = evaluated.filter((r) => r.decision === "INVESTIGATE" && r.evaluation!.netReturnPct !== null);
  const avoid = evaluated.filter((r) => r.decision === "AVOID" && r.evaluation!.grossReturnPct !== null);
  const watch = evaluated.filter((r) => r.decision === "WATCH" && r.evaluation!.grossReturnPct !== null);
  return {
    totalDecisions: records.length,
    open: records.filter((r) => r.status === "open").length,
    evaluated: evaluated.length,
    byDecision,
    investigateAvgNetReturnPct: inv.length ? Number((inv.reduce((s, r) => s + r.evaluation!.netReturnPct!, 0) / inv.length).toFixed(3)) : null,
    avoidAccuracyPct: avoid.length ? Number(((avoid.filter((r) => r.evaluation!.outcome === "avoided_loss").length / avoid.length) * 100).toFixed(1)) : null,
    watchMissedGainPct: watch.length ? Number(((watch.filter((r) => r.evaluation!.outcome === "missed_gain").length / watch.length) * 100).toFixed(1)) : null,
    methodology: `Paper only. INVESTIGATE = simulated long; WATCH = abstain-track; AVOID = simulated abstention scored on avoided loss. Costs: ${SWAP_FEE_PCT}% swap fee each way + constant-product slippage on hypothetical notional. Past paper results do not predict real performance.`,
  };
}

/** Append-only JSONL store: decisions are appended when taken; evaluations
 *  are appended as superseding records with the same id (latest wins). */
export class PaperLab {
  private file: string;
  private records = new Map<string, PaperDecision>();

  constructor(dir: string) {
    this.file = join(dir, "paper-lab.jsonl");
  }

  async init(): Promise<void> {
    await mkdir(dirname(this.file), { recursive: true });
    if (existsSync(this.file)) {
      const text = await readFile(this.file, "utf8");
      for (const line of text.split("\n").filter(Boolean)) {
        try {
          const r = JSON.parse(line) as PaperDecision;
          this.records.set(r.id, r);
        } catch { /* corrupt line skipped; store stays available */ }
      }
    }
  }

  private async persist(r: PaperDecision): Promise<void> {
    this.records.set(r.id, r);
    await appendFile(this.file, `${JSON.stringify(r)}\n`, "utf8");
  }

  async recordFromBrief(brief: Brief, notionalUsd = 100): Promise<PaperDecision> {
    const d: PaperDecision = {
      id: `paper_${brief.cycleId}_${brief.pool.poolAddress.slice(0, 8)}`,
      cycleId: brief.cycleId,
      timestampUtc: new Date().toISOString(),
      poolAddress: brief.pool.poolAddress,
      poolName: brief.pool.name,
      decision: brief.decision,
      entryPriceUsd: brief.pool.baseTokenPriceUsd,
      reserveUsd: brief.pool.reserveUsd,
      riskScore: brief.risk.riskScore,
      confidenceScore: brief.confidence.score,
      hypotheticalNotionalUsd: notionalUsd,
      status: "open",
      evaluation: null,
      disclaimer: PAPER_DISCLAIMER,
    };
    await this.persist(d);
    return d;
  }

  /**
   * Evaluate every open decision from earlier cycles against current pools.
   *
   * Anti-look-ahead invariants enforced here:
   * 1. A decision is only evaluated against pools from a LATER cycle
   *    (cycleId differs) — never against the data that produced it.
   * 2. A decision is only evaluated strictly AFTER its own timestampUtc;
   *    a record dated in the future (clock skew/corruption) is skipped.
   * 3. The entry price, reserve, risk and confidence used at evaluation are
   *    the values frozen in the decision record at decision time; later
   *    market data can only supply the exit price, never rewrite the entry.
   * 4. Costs are always deducted: round-trip swap fees (0.25% x2, declared
   *    assumption) plus constant-product slippage on the hypothetical
   *    notional. Net return is null (not zero) when slippage is unknowable.
   */
  async evaluateOpen(currentPools: Map<string, PoolSnapshot>, currentCycleId: string): Promise<PaperDecision[]> {
    const done: PaperDecision[] = [];
    const nowMs = Date.now();
    for (const r of [...this.records.values()]) {
      if (r.status !== "open" || r.cycleId === currentCycleId) continue;
      if (!(Date.parse(r.timestampUtc) < nowMs)) continue; // temporal guard
      const evaluated = evaluatePaperDecision(r, currentPools.get(r.poolAddress), new Date(nowMs));
      await this.persist(evaluated);
      done.push(evaluated);
    }
    return done;
  }

  all(): PaperDecision[] {
    return [...this.records.values()].sort((a, b) => a.timestampUtc.localeCompare(b.timestampUtc));
  }

  summary(): PaperSummary {
    return summarizePaper(this.all());
  }
}
