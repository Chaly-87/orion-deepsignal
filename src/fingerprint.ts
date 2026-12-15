import { poolAgeHours, sellPressure, volumeLiquidityRatio } from "./anomaly.js";
import type { FingerprintDimension, PoolSnapshot, RiskFingerprint, TokenInfo } from "./types.js";

/** Piecewise-linear risk mapping through (value, risk) anchors. */
function mapRisk(value: number, anchors: Array<[number, number]>): number {
  if (value <= anchors[0][0]) return anchors[0][1];
  for (let i = 1; i < anchors.length; i++) {
    if (value <= anchors[i][0]) {
      const [x0, y0] = anchors[i - 1];
      const [x1, y1] = anchors[i];
      return Math.round(y0 + ((value - x0) / (x1 - x0)) * (y1 - y0));
    }
  }
  return anchors[anchors.length - 1][1];
}

const dim = (
  key: FingerprintDimension["key"], label: string, risk: number | null,
  rawValue: number | null, rawUnit: string, note: string,
): FingerprintDimension => ({ key, label, risk, rawValue, rawUnit, available: risk !== null, note });

/**
 * Multidimensional Risk Fingerprint: every token/pool gets an 8-dimension
 * risk vector (0 = low risk, 100 = high risk) with the raw metric beside
 * each dimension. Unavailable dimensions stay null — never imputed.
 */
export function buildFingerprint(pool: PoolSnapshot, info: TokenInfo | null, now = new Date()): RiskFingerprint {
  const dims: FingerprintDimension[] = [];

  dims.push(pool.reserveUsd === null
    ? dim("liquidity", "Liquidity depth", null, null, "USD reserve", "Reserve not reported.")
    : dim("liquidity", "Liquidity depth",
        mapRisk(Math.log10(Math.max(1, pool.reserveUsd)), [[3, 95], [4, 72], [4.7, 48], [5.4, 22], [6, 6], [7, 0]]),
        pool.reserveUsd, "USD reserve", `Reserve $${pool.reserveUsd.toFixed(0)} (log-scaled).`));

  const ratio = volumeLiquidityRatio(pool);
  dims.push(ratio === null
    ? dim("churn", "Volume/liquidity churn", null, null, "ratio h1", "Volume or reserve missing.")
    : dim("churn", "Volume/liquidity churn",
        mapRisk(ratio, [[0, 0], [0.5, 25], [1.5, 55], [3, 80], [10, 100]]),
        Number(ratio.toFixed(3)), "ratio h1", `1h volume is ${ratio.toFixed(2)}x reserve.`));

  const move = pool.priceChangePct.h1;
  dims.push(move === null
    ? dim("volatility", "Volatility (1h)", null, null, "%", "1h price change missing.")
    : dim("volatility", "Volatility (1h)",
        mapRisk(Math.abs(move), [[0, 0], [10, 25], [25, 55], [50, 80], [100, 100]]),
        move, "%", `1h move ${move.toFixed(1)}%.`));

  const age = poolAgeHours(pool, now);
  dims.push(age === null
    ? dim("age", "Pool age", null, null, "hours", "Creation time missing.")
    : dim("age", "Pool age",
        mapRisk(age, [[0, 100], [2, 92], [24, 75], [168, 48], [720, 18], [4320, 2]]),
        Number(age.toFixed(1)), "hours", `Pool age ${age.toFixed(1)}h.`));

  dims.push(!info || info.topHoldersPct === null
    ? dim("concentration", "Holder concentration (top 10)", null, null, "%", "Top-10 holder share unavailable (Analyst-level or not fetched).")
    : dim("concentration", "Holder concentration (top 10)",
        mapRisk(info.topHoldersPct, [[0, 2], [20, 18], [30, 38], [50, 66], [70, 90], [90, 100]]),
        info.topHoldersPct, "%", `Top 10 holders control ${info.topHoldersPct.toFixed(1)}%.`));

  const sp = sellPressure(pool);
  dims.push(sp === null
    ? dim("sellPressure", "Sell pressure (1h)", null, null, "share", "Buy/sell counts missing.")
    : dim("sellPressure", "Sell pressure (1h)",
        mapRisk(sp, [[0.3, 2], [0.5, 20], [0.65, 52], [0.8, 82], [1, 100]]),
        Number(sp.toFixed(3)), "share", `${(sp * 100).toFixed(0)}% of 1h trades are sells.`));

  dims.push(!info || !info.authorityKnown
    ? dim("authority", "Token authorities", null, null, "mint/freeze", "Authority status not verified this cycle.")
    : info.mintAuthority || info.freezeAuthority
      ? dim("authority", "Token authorities", 100, 1, "active authority", `Active authority: ${[info.mintAuthority ? "mint" : null, info.freezeAuthority ? "freeze" : null].filter(Boolean).join("+")}.`)
      : dim("authority", "Token authorities", 0, 0, "active authority", "Mint and freeze authorities revoked."));

  const gap = pool.fdvUsd !== null && pool.reserveUsd !== null && pool.reserveUsd > 0 ? pool.fdvUsd / pool.reserveUsd : null;
  dims.push(gap === null
    ? dim("fdvGap", "FDV/liquidity gap", null, null, "ratio", "FDV or reserve missing.")
    : dim("fdvGap", "FDV/liquidity gap",
        mapRisk(gap, [[1, 0], [20, 25], [100, 55], [500, 82], [2000, 100]]),
        Number(gap.toFixed(1)), "ratio", `FDV is ${gap.toFixed(0)}x reserve.`));

  const weights: Record<FingerprintDimension["key"], number> = {
    liquidity: 3, churn: 2.5, volatility: 2, age: 2, concentration: 2, sellPressure: 1.5, authority: 3, fdvGap: 1.5,
  };
  let wSum = 0; let acc = 0;
  for (const d of dims) {
    if (d.risk !== null) { acc += d.risk * weights[d.key]; wSum += weights[d.key]; }
  }
  const compositeRisk = wSum > 0 ? Math.round(acc / wSum) : null;
  const letters: Record<FingerprintDimension["key"], string> = {
    liquidity: "L", churn: "C", volatility: "V", age: "A", concentration: "X", sellPressure: "S", authority: "U", fdvGap: "F",
  };
  const signature = dims.map((d) => `${letters[d.key]}${d.risk === null ? "--" : String(d.risk).padStart(2, "0")}`).join("-");
  return {
    poolAddress: pool.poolAddress,
    tokenAddress: pool.baseTokenAddress,
    dimensions: dims,
    compositeRisk,
    availableDimensions: dims.filter((d) => d.available).length,
    totalDimensions: dims.length,
    signature,
    methodology: "8-dimension risk vector; each dimension piecewise-mapped from its raw metric (anchors in code); composite = weighted mean of available dimensions only. Unavailable dimensions are null, never imputed.",
  };
}

/** Euclidean distance over shared available dimensions (0 = identical). */
export function fingerprintDistance(a: RiskFingerprint, b: RiskFingerprint): number | null {
  let sum = 0; let n = 0;
  for (const da of a.dimensions) {
    const db = b.dimensions.find((x) => x.key === da.key);
    if (da.risk !== null && db?.risk !== null && db !== undefined) {
      sum += (da.risk - db.risk) ** 2; n++;
    }
  }
  return n === 0 ? null : Number(Math.sqrt(sum / n).toFixed(2));
}
