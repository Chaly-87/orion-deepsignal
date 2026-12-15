import type { Anomaly, PoolSnapshot } from "./types.js";

export function volumeLiquidityRatio(pool: PoolSnapshot): number | null {
  if (pool.volumeUsd.h1 === null || pool.reserveUsd === null || pool.reserveUsd <= 0) return null;
  return pool.volumeUsd.h1 / pool.reserveUsd;
}

export function poolAgeHours(pool: PoolSnapshot, now = new Date()): number | null {
  if (!pool.poolCreatedAt) return null;
  const t = Date.parse(pool.poolCreatedAt);
  if (!Number.isFinite(t)) return null;
  return Math.max(0, (now.getTime() - t) / 3_600_000);
}

export function sellPressure(pool: PoolSnapshot): number | null {
  const { buys, sells } = pool.transactionsH1;
  if (buys === null || sells === null || buys + sells === 0) return null;
  return sells / (buys + sells);
}

/**
 * Anomaly detection. A high volume/liquidity ratio is a signal to
 * investigate (possible wash activity, news spike or thin book) — never,
 * by itself, proof of fraud.
 */
export function detectAnomalies(pool: PoolSnapshot, now = new Date()): Anomaly[] {
  const out: Anomaly[] = [];
  const ratio = volumeLiquidityRatio(pool);
  if (ratio !== null && ratio >= 1) {
    out.push({
      kind: "volume_liquidity_ratio",
      severity: ratio >= 3 ? "high" : "warn",
      metric: "volume_h1 / reserve_usd",
      value: Number(ratio.toFixed(3)),
      threshold: ">= 1 warn, >= 3 high",
      explanation: `1h volume is ${ratio.toFixed(2)}x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.`,
    });
  }
  const move = pool.priceChangePct.h1;
  if (move !== null && Math.abs(move) >= 20) {
    out.push({
      kind: "price_move",
      severity: Math.abs(move) >= 50 ? "high" : "warn",
      metric: "price_change_h1_pct",
      value: move,
      threshold: "|move| >= 20% warn, >= 50% high",
      explanation: `Price moved ${move.toFixed(1)}% in 1h — sharp moves in thin pools amplify slippage and manipulation risk.`,
    });
  }
  if (pool.reserveUsd !== null && pool.reserveUsd < 10_000) {
    out.push({
      kind: "low_liquidity",
      severity: pool.reserveUsd < 2_500 ? "high" : "warn",
      metric: "reserve_usd",
      value: pool.reserveUsd,
      threshold: "< $10k warn, < $2.5k high",
      explanation: `Reserve is $${pool.reserveUsd.toFixed(0)} — exits would move price materially; quotes are fragile.`,
    });
  }
  const age = poolAgeHours(pool, now);
  if (age !== null && age < 24) {
    out.push({
      kind: "young_pool",
      severity: age < 2 ? "high" : "warn",
      metric: "pool_age_hours",
      value: Number(age.toFixed(2)),
      threshold: "< 24h warn, < 2h high",
      explanation: `Pool is ${age.toFixed(1)}h old — no track record; rug/liquidity-pull risk cannot be excluded yet.`,
    });
  }
  const sp = sellPressure(pool);
  if (sp !== null && sp >= 0.65) {
    out.push({
      kind: "sell_pressure",
      severity: sp >= 0.8 ? "high" : "warn",
      metric: "sells / (buys+sells) h1",
      value: Number(sp.toFixed(3)),
      threshold: ">= 0.65 warn, >= 0.80 high",
      explanation: `${(sp * 100).toFixed(0)}% of 1h trades are sells — distribution pressure; check whether it persists across windows.`,
    });
  }
  if (pool.fdvUsd !== null && pool.reserveUsd !== null && pool.reserveUsd > 0) {
    const gap = pool.fdvUsd / pool.reserveUsd;
    if (gap >= 100) {
      out.push({
        kind: "fdv_liquidity_gap",
        severity: gap >= 500 ? "high" : "warn",
        metric: "fdv_usd / reserve_usd",
        value: Number(gap.toFixed(1)),
        threshold: ">= 100 warn, >= 500 high",
        explanation: `FDV is ${gap.toFixed(0)}x the reserve — valuation rests on a very thin market.`,
      });
    }
  }
  return out;
}
