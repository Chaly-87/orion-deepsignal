import type { DeepSignalData } from './types'

/** Snapshot REAL do ciclo cycle_2026-12-12T10-07-55-150Z (CoinGecko MCP keyless). Fingerprints/confiança/paper/actividade do backend DeepSignal; payloads completos para verificação SHA-256 no browser; sparklines derivadas das variações observadas. */
export const realSnapshot: DeepSignalData = {
 "mode": "fallback",
 "generatedAt": "2026-12-12T10:08:01.661Z",
 "cycle": 1,
 "cycleId": "cycle_2026-12-12T10-07-55-150Z",
 "poolsScanned": 59,
 "pools": [
  {
   "id": "5hDQW86UhYkaxjLA3zjvQ8iSsZzYAe2e9yU71RHhmC2Z",
   "pair": "QRL / SOL",
   "token": "QRL",
   "dex": "pumpswap",
   "priceUsd": 7.62426973584688e-05,
   "liquidityUsd": 130162.6058,
   "volume1hUsd": 6183670.92156473,
   "volume24hUsd": 9982330.78588855,
   "change1hPct": 22.192,
   "change24hPct": 42.701,
   "txns1h": 13765,
   "holders": 2022,
   "top10Pct": 95.8843,
   "spark": [
    100.0,
    106.33,
    112.65,
    119.65,
    126.88,
    132.64,
    136.93,
    140.13,
    140.07,
    140.01
   ],
   "decision": "INVESTIGATE",
   "riskScore": 48,
   "anomaly": "1h volume is 47.51x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 33,
    "Volume/liquidity churn": 100,
    "Volatility (1h)": 49,
    "Pool age": 94,
    "Holder concentration (top 10)": 100,
    "Sell pressure (1h)": 6,
    "Token authorities": 0,
    "FDV/liquidity gap": 0
   },
   "fingerprintSignature": "L33-C100-V49-A94-X100-S06-U00-F00",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 33,
     "rawValue": 130162.6058,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $130163 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 100,
     "rawValue": 47.507,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 47.51x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 49,
     "rawValue": 22.192,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 22.2%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 94,
     "rawValue": 1.6,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 1.6h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 100,
     "rawValue": 95.8843,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 95.9%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 6,
     "rawValue": 0.339,
     "rawUnit": "share",
     "available": true,
     "note": "34% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 0,
     "rawValue": 0.6,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 1x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_5hDQW86U",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $130163 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=130162.6058"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 47.51 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=47.507"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 7,
     "maxPoints": 15,
     "reason": "1h move 22.2% — volatile.",
     "evidence": "h1=22.192"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 1.6h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-12T08:34:51Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 34% (< 55%).",
     "evidence": "sell_share=0.339"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 80.25974025974025 strong; top holders 95.8843% concentrated",
     "evidence": "gt=80.25974025974025 topHoldersPct=95.8843 holders=2022"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "662qnLADjkNAapPs4JKfYG5Y1QYTBNrVGMR6A9qfAMCp",
   "pair": "2026 / SOL",
   "token": "2026",
   "dex": "pumpswap",
   "priceUsd": 5.3306118215524996e-05,
   "liquidityUsd": 93815.8717,
   "volume1hUsd": 4452813.52934117,
   "volume24hUsd": 5497011.29394237,
   "change1hPct": 16.785,
   "change24hPct": 25.034,
   "txns1h": 12366,
   "holders": 1587,
   "top10Pct": 98.6451,
   "spark": [
    100.0,
    103.71,
    107.42,
    111.36,
    115.38,
    118.85,
    121.76,
    124.02,
    124.28,
    124.55
   ],
   "decision": "INVESTIGATE",
   "riskScore": 48,
   "anomaly": "1h volume is 47.46x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 38,
    "Volume/liquidity churn": 100,
    "Volatility (1h)": 39,
    "Pool age": 95,
    "Holder concentration (top 10)": 100,
    "Sell pressure (1h)": 13,
    "Token authorities": 0,
    "FDV/liquidity gap": 0
   },
   "fingerprintSignature": "L38-C100-V39-A95-X100-S13-U00-F00",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 38,
     "rawValue": 93815.8717,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $93816 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 100,
     "rawValue": 47.463,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 47.46x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 39,
     "rawValue": 16.785,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 16.8%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 95,
     "rawValue": 1.2,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 1.2h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 100,
     "rawValue": 98.6451,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 98.6%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 13,
     "rawValue": 0.419,
     "rawUnit": "share",
     "available": true,
     "note": "42% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 0,
     "rawValue": 0.6,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 1x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_662qnLAD",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $93816 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=93815.8717"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 47.46 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=47.463"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 7,
     "maxPoints": 15,
     "reason": "1h move 16.8% — volatile.",
     "evidence": "h1=16.785"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 1.2h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-12T08:58:31Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 42% (< 55%).",
     "evidence": "sell_share=0.419"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 73.5064935064935 strong; top holders 98.6451% concentrated",
     "evidence": "gt=73.5064935064935 topHoldersPct=98.6451 holders=1587"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "5zA7M7uxrTuUGGhXtFRaMxvKXbFGTmiBsUmguycgK15s",
   "pair": "QRL / SOL",
   "token": "QRL",
   "dex": "pumpswap",
   "priceUsd": 5.296097671073835e-05,
   "liquidityUsd": 92716.1857,
   "volume1hUsd": 3856882.53099105,
   "volume24hUsd": 3991618.67257202,
   "change1hPct": 35.192,
   "change24hPct": 38.951,
   "txns1h": 11347,
   "holders": 1279,
   "top10Pct": 98.2518,
   "spark": [
    100.0,
    105.77,
    111.54,
    117.87,
    124.39,
    130.98,
    137.64,
    142.66,
    142.77,
    142.88
   ],
   "decision": "INVESTIGATE",
   "riskScore": 52,
   "anomaly": "1h volume is 41.60x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 38,
    "Volume/liquidity churn": 100,
    "Volatility (1h)": 65,
    "Pool age": 96,
    "Holder concentration (top 10)": 100,
    "Sell pressure (1h)": 10,
    "Token authorities": 0,
    "FDV/liquidity gap": 0
   },
   "fingerprintSignature": "L38-C100-V65-A96-X100-S10-U00-F00",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 38,
     "rawValue": 92716.1857,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $92716 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 100,
     "rawValue": 41.599,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 41.60x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 65,
     "rawValue": 35.192,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 35.2%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 96,
     "rawValue": 1,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 1.0h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 100,
     "rawValue": 98.2518,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 98.3%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 10,
     "rawValue": 0.394,
     "rawUnit": "share",
     "available": true,
     "note": "39% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 0,
     "rawValue": 0.6,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 1x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $92716 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=92716.1857"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 41.60 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=41.599"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 11,
     "maxPoints": 15,
     "reason": "1h move 35.2% — sharp.",
     "evidence": "h1=35.192"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 1.0h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-12T09:07:26Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 39% (< 55%).",
     "evidence": "sell_share=0.394"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 78.7012987012987 strong; top holders 98.2518% concentrated",
     "evidence": "gt=78.7012987012987 topHoldersPct=98.2518 holders=1279"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
   "pair": "SOL / USDC",
   "token": "SOL",
   "dex": "orca",
   "priceUsd": 57.78711302095914,
   "liquidityUsd": 14346081.9764,
   "volume1hUsd": 1414228.10500251,
   "volume24hUsd": 55768694.8834143,
   "change1hPct": -0.207,
   "change24hPct": 0.608,
   "txns1h": 1589,
   "holders": 3923955,
   "top10Pct": 59.6826,
   "spark": [
    100.0,
    100.09,
    100.18,
    100.2,
    100.2,
    100.19,
    100.16,
    100.13,
    100.13,
    100.14
   ],
   "decision": "WATCH",
   "riskScore": 4,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 0.93,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 0,
    "Volume/liquidity churn": 5,
    "Volatility (1h)": 1,
    "Pool age": 2,
    "Holder concentration (top 10)": 78,
    "Sell pressure (1h)": 25,
    "Token authorities": 0,
    "FDV/liquidity gap": 39
   },
   "fingerprintSignature": "L00-C05-V01-A02-X78-S25-U00-F39",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 0,
     "rawValue": 14346081.9764,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $14346082 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 5,
     "rawValue": 0.099,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.10x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 1,
     "rawValue": -0.207,
     "rawUnit": "%",
     "available": true,
     "note": "1h move -0.2%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 2,
     "rawValue": 5410.1,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 5410.1h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 78,
     "rawValue": 59.6826,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 59.7%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 25,
     "rawValue": 0.525,
     "rawUnit": "share",
     "available": true,
     "note": "52% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 39,
     "rawValue": 56.5,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 56x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 8.3,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 33%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_Czfq3xZZ",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "PASS",
     "points": 0,
     "maxPoints": 20,
     "reason": "Reserve $14346082 >= $250k.",
     "evidence": "reserve_in_usd=14346081.9764"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.10 (< 0.5).",
     "evidence": "ratio=0.099"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 0.2% (< 10%).",
     "evidence": "h1=-0.207"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 225d (>= 30d).",
     "evidence": "created=2026-05-01T00:00:06Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 52% (< 55%).",
     "evidence": "sell_share=0.525"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 89.6103896103896 strong; top holders 59.6826% concentrated",
     "evidence": "gt=89.6103896103896 topHoldersPct=59.6826 holders=3923955"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
   "pair": "PREDICT / SOL",
   "token": "PREDICT",
   "dex": "pumpswap",
   "priceUsd": 0.002715986580063463,
   "liquidityUsd": 193225.901,
   "volume1hUsd": 986737.216669448,
   "volume24hUsd": 35837526.4613505,
   "change1hPct": 8.61,
   "change24hPct": 5996.548,
   "txns1h": 5190,
   "holders": 2950,
   "top10Pct": 69.2372,
   "spark": [
    100.0,
    988.38,
    1876.75,
    2399.65,
    2800.72,
    3020.4,
    3058.68,
    3087.6,
    3088.44,
    3089.29
   ],
   "decision": "INVESTIGATE",
   "riskScore": 47,
   "anomaly": "1h volume is 5.11x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 26,
    "Volume/liquidity churn": 86,
    "Volatility (1h)": 22,
    "Pool age": 78,
    "Holder concentration (top 10)": 89,
    "Sell pressure (1h)": 2,
    "Token authorities": 0,
    "FDV/liquidity gap": 17
   },
   "fingerprintSignature": "L26-C86-V22-A78-X89-S02-U00-F17",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 26,
     "rawValue": 193225.901,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $193226 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 86,
     "rawValue": 5.107,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 5.11x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 22,
     "rawValue": 8.61,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 8.6%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 78,
     "rawValue": 20.6,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 20.6h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 89,
     "rawValue": 69.2372,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 69.2%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 2,
     "rawValue": 0.172,
     "rawUnit": "share",
     "available": true,
     "note": "17% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 17,
     "rawValue": 14.1,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 14x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $193226 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=193225.901"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 5.11 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=5.107"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 8.6% (< 10%).",
     "evidence": "h1=8.61"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 20.6h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-11T13:32:19Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 17% (< 55%).",
     "evidence": "sell_share=0.172"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "FAIL",
     "points": 10,
     "maxPoints": 10,
     "reason": "GT Score 31.68831168831169 < 40; top holders 69.2372% concentrated",
     "evidence": "gt=31.68831168831169 topHoldersPct=69.2372 holders=2950"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
   "pair": "SOL / USDC",
   "token": "SOL",
   "dex": "humidifi",
   "priceUsd": 57.96276530544664,
   "liquidityUsd": 92759.1141,
   "volume1hUsd": 458222.624785536,
   "volume24hUsd": 17013559.8117241,
   "change1hPct": 0.019,
   "change24hPct": 0.779,
   "txns1h": 1652,
   "holders": 3923955,
   "top10Pct": 59.6826,
   "spark": [
    100.0,
    100.12,
    100.23,
    100.26,
    100.27,
    100.27,
    100.27,
    100.28,
    100.27,
    100.27
   ],
   "decision": "INVESTIGATE",
   "riskScore": 26,
   "anomaly": "1h volume is 4.94x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 38,
    "Volume/liquidity churn": 86,
    "Volatility (1h)": 0,
    "Pool age": 2,
    "Holder concentration (top 10)": 78,
    "Sell pressure (1h)": 28,
    "Token authorities": 0,
    "FDV/liquidity gap": 100
   },
   "fingerprintSignature": "L38-C86-V00-A02-X78-S28-U00-F100",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 38,
     "rawValue": 92759.1141,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $92759 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 86,
     "rawValue": 4.94,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 4.94x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 0,
     "rawValue": 0.019,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 0.0%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 2,
     "rawValue": 5410.1,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 5410.1h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 78,
     "rawValue": 59.6826,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 59.7%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 28,
     "rawValue": 0.537,
     "rawUnit": "share",
     "available": true,
     "note": "54% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 100,
     "rawValue": 8758.4,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 8758x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $92759 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=92759.1141"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 4.94 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=4.940"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 0.0% (< 10%).",
     "evidence": "h1=0.019"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 225d (>= 30d).",
     "evidence": "created=2026-05-01T00:00:00Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 54% (< 55%).",
     "evidence": "sell_share=0.537"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 89.6103896103896 strong; top holders 59.6826% concentrated",
     "evidence": "gt=89.6103896103896 topHoldersPct=59.6826 holders=3923955"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
   "pair": "BEAT / SOL",
   "token": "BEAT",
   "dex": "pumpswap",
   "priceUsd": 0.000701623795368949,
   "liquidityUsd": 64413.6271,
   "volume1hUsd": 236322.609938047,
   "volume24hUsd": 5889447.78060484,
   "change1hPct": 7.312,
   "change24hPct": 2543.458,
   "txns1h": 6391,
   "holders": 4512,
   "top10Pct": 22.1051,
   "spark": [
    100.0,
    476.81,
    853.62,
    3626.42,
    7197.88,
    9032.27,
    9129.59,
    9195.48,
    9167.11,
    9138.74
   ],
   "decision": "INVESTIGATE",
   "riskScore": 40,
   "anomaly": "1h volume is 3.67x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 44,
    "Volume/liquidity churn": 82,
    "Volatility (1h)": 18,
    "Pool age": 90,
    "Holder concentration (top 10)": 22,
    "Sell pressure (1h)": 15,
    "Token authorities": 0,
    "FDV/liquidity gap": 12
   },
   "fingerprintSignature": "L44-C82-V18-A90-X22-S15-U00-F12",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 44,
     "rawValue": 64413.6271,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $64414 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 82,
     "rawValue": 3.669,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 3.67x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 18,
     "rawValue": 7.312,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 7.3%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 90,
     "rawValue": 4.9,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 4.9h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 22,
     "rawValue": 22.1051,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 22.1%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 15,
     "rawValue": 0.443,
     "rawUnit": "share",
     "available": true,
     "note": "44% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 12,
     "rawValue": 9.8,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 10x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_12y22NrW",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $64414 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=64413.6271"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 3.67 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=3.669"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 7.3% (< 10%).",
     "evidence": "h1=7.312"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 4.9h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-12T05:15:17Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 44% (< 55%).",
     "evidence": "sell_share=0.443"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 3,
     "maxPoints": 10,
     "reason": "GT Score 68.31168831168831 moderate",
     "evidence": "gt=68.31168831168831 topHoldersPct=22.1051 holders=4512"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
   "pair": "QOGE / SOL",
   "token": "QOGE",
   "dex": "pumpswap",
   "priceUsd": 6.188679963156009e-05,
   "liquidityUsd": 47349.4109,
   "volume1hUsd": 203905.335292857,
   "volume24hUsd": 974915.294517413,
   "change1hPct": 16.645,
   "change24hPct": 104.676,
   "txns1h": 12221,
   "holders": 3330,
   "top10Pct": 65.8303,
   "spark": [
    100.0,
    115.51,
    131.02,
    150.58,
    171.5,
    184.2,
    188.69,
    192.1,
    192.3,
    192.5
   ],
   "decision": "INVESTIGATE",
   "riskScore": 57,
   "anomaly": "1h volume is 4.31x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 49,
    "Volume/liquidity churn": 84,
    "Volatility (1h)": 38,
    "Pool age": 89,
    "Holder concentration (top 10)": 85,
    "Sell pressure (1h)": 21,
    "Token authorities": 0,
    "FDV/liquidity gap": 0
   },
   "fingerprintSignature": "L49-C84-V38-A89-X85-S21-U00-F00",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 49,
     "rawValue": 47349.4109,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $47349 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 84,
     "rawValue": 4.306,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 4.31x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 38,
     "rawValue": 16.645,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 16.6%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 89,
     "rawValue": 5.5,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 5.5h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 85,
     "rawValue": 65.8303,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 65.8%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 21,
     "rawValue": 0.504,
     "rawUnit": "share",
     "available": true,
     "note": "50% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 0,
     "rawValue": 1.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 1x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_31vNW5aH",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 13,
     "maxPoints": 20,
     "reason": "Reserve $47349 is thin ($10k–$50k).",
     "evidence": "reserve_in_usd=47349.4109"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 4.31 (>= 3) — extreme churn relative to depth.",
     "evidence": "ratio=4.306"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 7,
     "maxPoints": 15,
     "reason": "1h move 16.6% — volatile.",
     "evidence": "h1=16.645"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 5.5h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-12T04:39:40Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 50% (< 55%).",
     "evidence": "sell_share=0.504"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "FAIL",
     "points": 7,
     "maxPoints": 10,
     "reason": "GT Score 48.41201298701298 moderate; top holders 65.8303% concentrated",
     "evidence": "gt=48.41201298701298 topHoldersPct=65.8303 holders=3330"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
   "pair": "ANT / USDC",
   "token": "ANT",
   "dex": "meteora",
   "priceUsd": 121.61898761405843,
   "liquidityUsd": 165164.0975,
   "volume1hUsd": 130077.766263609,
   "volume24hUsd": 17062823.1071882,
   "change1hPct": 0.026,
   "change24hPct": 4.333,
   "txns1h": 1085,
   "holders": 31238,
   "top10Pct": 60.4788,
   "spark": [
    100.0,
    100.64,
    101.28,
    101.42,
    101.38,
    101.36,
    101.37,
    101.38,
    101.4,
    101.42
   ],
   "decision": "AVOID",
   "riskScore": 37,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 0.97,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 29,
    "Volume/liquidity churn": 34,
    "Volatility (1h)": 0,
    "Pool age": 28,
    "Holder concentration (top 10)": 79,
    "Sell pressure (1h)": 15,
    "Token authorities": 100,
    "FDV/liquidity gap": 30
   },
   "fingerprintSignature": "L29-C34-V00-A28-X79-S15-U100-F30",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 29,
     "rawValue": 165164.0975,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $165164 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 34,
     "rawValue": 0.788,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.79x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 0,
     "rawValue": 0.026,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 0.0%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 28,
     "rawValue": 542.7,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 542.7h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 79,
     "rawValue": 60.4788,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 60.5%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 15,
     "rawValue": 0.448,
     "rawUnit": "share",
     "available": true,
     "note": "45% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 100,
     "rawValue": 1,
     "rawUnit": "active authority",
     "available": true,
     "note": "Active authority: mint+freeze."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 30,
     "rawValue": 34.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 34x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 11.7,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 67%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $165164 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=165164.0975"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "WARN",
     "points": 6,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.79 — elevated churn, investigate cause.",
     "evidence": "ratio=0.788"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 0.0% (< 10%).",
     "evidence": "h1=0.026"
    },
    {
     "rule": "pool_age",
     "status": "WARN",
     "points": 5,
     "maxPoints": 15,
     "reason": "Pool age 22.6d (7–30d) — short track record.",
     "evidence": "created=2026-11-19T19:25:09Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 45% (< 55%).",
     "evidence": "sell_share=0.448"
    },
    {
     "rule": "token_authorities",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Active mint+freeze authority — supply can change / accounts can be frozen by authority holder.",
     "evidence": "mint=active (address not disclosed) freeze=active (address not disclosed)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 74.02597402597402 strong; top holders 60.4788% concentrated",
     "evidence": "gt=74.02597402597402 topHoldersPct=60.4788 holders=31238"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
   "pair": "PSOL / SOL",
   "token": "PSOL",
   "dex": "orca",
   "priceUsd": 64.16346688443252,
   "liquidityUsd": 786642.061,
   "volume1hUsd": 110772.069807246,
   "volume24hUsd": 347047.237521892,
   "change1hPct": -0.204,
   "change24hPct": 0.614,
   "txns1h": 2530,
   "holders": 118680,
   "top10Pct": 16.418,
   "spark": [
    100.0,
    100.09,
    100.18,
    100.2,
    100.2,
    100.19,
    100.16,
    100.14,
    100.14,
    100.14
   ],
   "decision": "AVOID",
   "riskScore": 15,
   "anomaly": "FDV is 123x the reserve — valuation rests on a very thin market.",
   "source": "coingecko-mcp",
   "confidence": 0.97,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 9,
    "Volume/liquidity churn": 7,
    "Volatility (1h)": 1,
    "Pool age": 2,
    "Holder concentration (top 10)": 15,
    "Sell pressure (1h)": 12,
    "Token authorities": 100,
    "FDV/liquidity gap": 57
   },
   "fingerprintSignature": "L09-C07-V01-A02-X15-S12-U100-F57",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 9,
     "rawValue": 786642.061,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $786642 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 7,
     "rawValue": 0.141,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.14x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 1,
     "rawValue": -0.204,
     "rawUnit": "%",
     "available": true,
     "note": "1h move -0.2%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 2,
     "rawValue": 14027.3,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 14027.3h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 15,
     "rawValue": 16.418,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 16.4%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 12,
     "rawValue": 0.411,
     "rawUnit": "share",
     "available": true,
     "note": "41% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 100,
     "rawValue": 1,
     "rawUnit": "active authority",
     "available": true,
     "note": "Active authority: mint."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 57,
     "rawValue": 123.2,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 123x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 11.7,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 67%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "PASS",
     "points": 0,
     "maxPoints": 20,
     "reason": "Reserve $786642 >= $250k.",
     "evidence": "reserve_in_usd=786642.061"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.14 (< 0.5).",
     "evidence": "ratio=0.141"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 0.2% (< 10%).",
     "evidence": "h1=-0.204"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 584d (>= 30d).",
     "evidence": "created=2025-05-06T22:48:04Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 41% (< 55%).",
     "evidence": "sell_share=0.411"
    },
    {
     "rule": "token_authorities",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Active mint authority — supply can change / accounts can be frozen by authority holder.",
     "evidence": "mint=active (address not disclosed) freeze=null"
    },
    {
     "rule": "gt_score_holders",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "GT Score 73.0157142857143 strong",
     "evidence": "gt=73.0157142857143 topHoldersPct=16.418 holders=118680"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
   "pair": "CALYPSO / ANT",
   "token": "CALYPSO",
   "dex": "pumpswap",
   "priceUsd": 0.0016544529330113265,
   "liquidityUsd": 131651.5939,
   "volume1hUsd": 103248.642201655,
   "volume24hUsd": 7085278.76462762,
   "change1hPct": -5.148,
   "change24hPct": 3902.762,
   "txns1h": 1189,
   "holders": 4862,
   "top10Pct": 17.3481,
   "spark": [
    100.0,
    678.19,
    1256.37,
    1409.64,
    1421.27,
    1421.64,
    1410.76,
    1401.75,
    1398.37,
    1394.99
   ],
   "decision": "INVESTIGATE",
   "riskScore": 31,
   "anomaly": "Pool is 14.0h old — no track record; rug/liquidity-pull risk cannot be excluded yet.",
   "source": "coingecko-mcp",
   "confidence": 0.93,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 32,
    "Volume/liquidity churn": 34,
    "Volatility (1h)": 13,
    "Pool age": 83,
    "Holder concentration (top 10)": 16,
    "Sell pressure (1h)": 16,
    "Token authorities": 0,
    "FDV/liquidity gap": 15
   },
   "fingerprintSignature": "L32-C34-V13-A83-X16-S16-U00-F15",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 32,
     "rawValue": 131651.5939,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $131652 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 34,
     "rawValue": 0.784,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.78x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 13,
     "rawValue": -5.148,
     "rawUnit": "%",
     "available": true,
     "note": "1h move -5.1%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 83,
     "rawValue": 14,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 14.0h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 16,
     "rawValue": 17.3481,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 17.3%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 16,
     "rawValue": 0.457,
     "rawUnit": "share",
     "available": true,
     "note": "46% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 15,
     "rawValue": 12.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 12x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 8.3,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 33%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_5enUU5Q6",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $131652 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=131651.5939"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "WARN",
     "points": 6,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.78 — elevated churn, investigate cause.",
     "evidence": "ratio=0.784"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 5.1% (< 10%).",
     "evidence": "h1=-5.148"
    },
    {
     "rule": "pool_age",
     "status": "FAIL",
     "points": 15,
     "maxPoints": 15,
     "reason": "Pool age 14.0h (< 24h) — no track record; liquidity-pull risk unexcluded.",
     "evidence": "created=2026-12-11T20:10:12Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 46% (< 55%).",
     "evidence": "sell_share=0.457"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 3,
     "maxPoints": 10,
     "reason": "GT Score 51.21477272727273 moderate",
     "evidence": "gt=51.21477272727273 topHoldersPct=17.3481 holders=4862"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
   "pair": "DOOD / USDC",
   "token": "DOOD",
   "dex": "raydium",
   "priceUsd": 0.0013133720499803698,
   "liquidityUsd": 479620.348,
   "volume1hUsd": 94820.5827364322,
   "volume24hUsd": 455064.579130732,
   "change1hPct": 10.37,
   "change24hPct": 24.383,
   "txns1h": 1255,
   "holders": 108807,
   "top10Pct": 66.4002,
   "spark": [
    100.0,
    103.61,
    107.22,
    111.18,
    115.26,
    118.2,
    120.0,
    121.4,
    121.61,
    121.82
   ],
   "decision": "INVESTIGATE",
   "riskScore": 15,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 15,
    "Volume/liquidity churn": 10,
    "Volatility (1h)": 26,
    "Pool age": 2,
    "Holder concentration (top 10)": 86,
    "Sell pressure (1h)": 49,
    "Token authorities": 0,
    "FDV/liquidity gap": 28
   },
   "fingerprintSignature": "L15-C10-V26-A02-X86-S49-U00-F28",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 15,
     "rawValue": 479620.348,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $479620 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 10,
     "rawValue": 0.198,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.20x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 26,
     "rawValue": 10.37,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 10.4%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 2,
     "rawValue": 13965.1,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 13965.1h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 86,
     "rawValue": 66.4002,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 66.4%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 49,
     "rawValue": 0.634,
     "rawUnit": "share",
     "available": true,
     "note": "63% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 28,
     "rawValue": 27.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 27x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_5KXE8RMF",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "PASS",
     "points": 0,
     "maxPoints": 20,
     "reason": "Reserve $479620 >= $250k.",
     "evidence": "reserve_in_usd=479620.348"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.20 (< 0.5).",
     "evidence": "ratio=0.198"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 7,
     "maxPoints": 15,
     "reason": "1h move 10.4% — volatile.",
     "evidence": "h1=10.37"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 582d (>= 30d).",
     "evidence": "created=2025-05-09T13:00:11Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "Sell share 63% — mild distribution.",
     "evidence": "sell_share=0.634"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "WARN",
     "points": 4,
     "maxPoints": 10,
     "reason": "GT Score 83.37662337662339 strong; top holders 66.4002% concentrated",
     "evidence": "gt=83.37662337662339 topHoldersPct=66.4002 holders=108807"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
   "pair": "JOB / SOL",
   "token": "JOB",
   "dex": "pumpswap",
   "priceUsd": 0.002382546475290464,
   "liquidityUsd": 174971.2413,
   "volume1hUsd": 89760.9877546532,
   "volume24hUsd": 1001972.75801651,
   "change1hPct": -11.064,
   "change24hPct": -10.992,
   "txns1h": 903,
   "holders": 2833,
   "top10Pct": 10.7814,
   "spark": [
    100.0,
    98.37,
    96.74,
    95.19,
    93.66,
    92.13,
    90.61,
    89.46,
    89.42,
    89.38
   ],
   "decision": "INVESTIGATE",
   "riskScore": 20,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 1.0,
   "evidenceCompleteness": 1,
   "fingerprint": {
    "Liquidity depth": 28,
    "Volume/liquidity churn": 25,
    "Volatility (1h)": 27,
    "Pool age": 16,
    "Holder concentration (top 10)": 11,
    "Sell pressure (1h)": 14,
    "Token authorities": 0,
    "FDV/liquidity gap": 16
   },
   "fingerprintSignature": "L28-C25-V27-A16-X11-S14-U00-F16",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 28,
     "rawValue": 174971.2413,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $174971 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 25,
     "rawValue": 0.513,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.51x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 27,
     "rawValue": -11.064,
     "rawUnit": "%",
     "available": true,
     "note": "1h move -11.1%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 16,
     "rawValue": 1094.9,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 1094.9h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": 11,
     "rawValue": 10.7814,
     "rawUnit": "%",
     "available": true,
     "note": "Top 10 holders control 10.8%."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 14,
     "rawValue": 0.433,
     "rawUnit": "share",
     "available": true,
     "note": "43% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": 0,
     "rawValue": 0,
     "rawUnit": "active authority",
     "available": true,
     "note": "Mint and freeze authorities revoked."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 16,
     "rawValue": 13.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 13x reserve."
    }
   ],
   "confidenceBand": "high",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 35,
     "maxPoints": 35,
     "note": "100% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 20,
     "maxPoints": 20,
     "note": "Token info retrieved; sub-fields scored individually."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_HAUVBmNt",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $174971 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=174971.2413"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "WARN",
     "points": 6,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.51 — elevated churn, investigate cause.",
     "evidence": "ratio=0.513"
    },
    {
     "rule": "price_volatility_h1",
     "status": "WARN",
     "points": 7,
     "maxPoints": 15,
     "reason": "1h move -11.1% — volatile.",
     "evidence": "h1=-11.064"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 46d (>= 30d).",
     "evidence": "created=2026-10-27T19:13:28Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 43% (< 55%).",
     "evidence": "sell_share=0.433"
    },
    {
     "rule": "token_authorities",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Mint and freeze authorities reported revoked.",
     "evidence": "mint=null freeze=null (fields present)"
    },
    {
     "rule": "gt_score_holders",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "GT Score 85.45454545454545 strong",
     "evidence": "gt=85.45454545454545 topHoldersPct=10.7814 holders=2833"
    }
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
   "pair": "FRONTIER / SOL",
   "token": "FRONTIER",
   "dex": "raydium-clmm",
   "priceUsd": 0.8361185964630145,
   "liquidityUsd": 62564.1318,
   "volume1hUsd": 57537.5171879498,
   "volume24hUsd": 1600505.5387921,
   "change1hPct": 0.468,
   "change24hPct": 5.655,
   "txns1h": 2022,
   "holders": null,
   "top10Pct": null,
   "spark": [
    100.0,
    100.84,
    101.68,
    101.94,
    102.01,
    102.08,
    102.15,
    102.24,
    102.42,
    102.59
   ],
   "decision": "INVESTIGATE",
   "riskScore": 26,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 0.7,
   "evidenceCompleteness": 0.71,
   "fingerprint": {
    "Liquidity depth": 44,
    "Volume/liquidity churn": 38,
    "Volatility (1h)": 1,
    "Pool age": 15,
    "Holder concentration (top 10)": null,
    "Sell pressure (1h)": 17,
    "Token authorities": null,
    "FDV/liquidity gap": 3
   },
   "fingerprintSignature": "L44-C38-V01-A15-X---S17-U---F03",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 44,
     "rawValue": 62564.1318,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $62564 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 38,
     "rawValue": 0.92,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.92x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 1,
     "rawValue": 0.468,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 0.5%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 15,
     "rawValue": 1383.7,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 1383.7h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": null,
     "rawValue": null,
     "rawUnit": "%",
     "available": false,
     "note": "Top-10 holder share unavailable (Analyst-level or not fetched)."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 17,
     "rawValue": 0.465,
     "rawUnit": "share",
     "available": true,
     "note": "46% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": null,
     "rawValue": null,
     "rawUnit": "mint/freeze",
     "available": false,
     "note": "Authority status not verified this cycle."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 3,
     "rawValue": 3.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 3x reserve."
    }
   ],
   "confidenceBand": "medium",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 24.8,
     "maxPoints": 35,
     "note": "71% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 0,
     "maxPoints": 20,
     "note": "No token info this cycle."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_FCiJLAZd",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $62564 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=62564.1318"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "WARN",
     "points": 6,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.92 — elevated churn, investigate cause.",
     "evidence": "ratio=0.920"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 0.5% (< 10%).",
     "evidence": "h1=0.468"
    },
    {
     "rule": "pool_age",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "Pool age 58d (>= 30d).",
     "evidence": "created=2026-10-15T18:26:00Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 46% (< 55%).",
     "evidence": "sell_share=0.465"
    },
    {
     "rule": "token_authorities",
     "status": "UNKNOWN",
     "points": 8,
     "maxPoints": 15,
     "reason": "Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
     "evidence": "token_info rawAvailable=false authorityKnown=false"
    },
    {
     "rule": "gt_score_holders",
     "status": "UNKNOWN",
     "points": 5,
     "maxPoints": 10,
     "reason": "GT Score / holder concentration not verified (Analyst-level data may be required).",
     "evidence": "gt=null topHoldersPct=null"
    }
   ],
   "insufficient": [
    "token_authorities: Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
    "gt_score_holders: GT Score / holder concentration not verified (Analyst-level data may be required).",
    "Token info (authorities, GT Score, holders) was not retrieved this cycle — authority and concentration risk remain unverified.",
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "token info not retrieved (authorities, GT Score, holders unverified)",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  },
  {
   "id": "HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo",
   "pair": "TWO / SOL",
   "token": "TWO",
   "dex": "pumpswap",
   "priceUsd": 0.001545887237220415,
   "liquidityUsd": 103911.4431,
   "volume1hUsd": 43823.5385584264,
   "volume24hUsd": 1737777.82095658,
   "change1hPct": 2.782,
   "change24hPct": 112.103,
   "txns1h": 510,
   "holders": null,
   "top10Pct": null,
   "spark": [
    100.0,
    116.61,
    133.22,
    142.46,
    149.24,
    152.95,
    153.58,
    154.26,
    155.11,
    155.97
   ],
   "decision": "WATCH",
   "riskScore": 30,
   "anomaly": null,
   "source": "coingecko-mcp",
   "confidence": 0.7,
   "evidenceCompleteness": 0.71,
   "fingerprint": {
    "Liquidity depth": 36,
    "Volume/liquidity churn": 21,
    "Volatility (1h)": 7,
    "Pool age": 66,
    "Holder concentration (top 10)": null,
    "Sell pressure (1h)": 20,
    "Token authorities": null,
    "FDV/liquidity gap": 17
   },
   "fingerprintSignature": "L36-C21-V07-A66-X---S20-U---F17",
   "fingerprintDims": [
    {
     "key": "liquidity",
     "label": "Liquidity depth",
     "risk": 36,
     "rawValue": 103911.4431,
     "rawUnit": "USD reserve",
     "available": true,
     "note": "Reserve $103911 (log-scaled)."
    },
    {
     "key": "churn",
     "label": "Volume/liquidity churn",
     "risk": 21,
     "rawValue": 0.422,
     "rawUnit": "ratio h1",
     "available": true,
     "note": "1h volume is 0.42x reserve."
    },
    {
     "key": "volatility",
     "label": "Volatility (1h)",
     "risk": 7,
     "rawValue": 2.782,
     "rawUnit": "%",
     "available": true,
     "note": "1h move 2.8%."
    },
    {
     "key": "age",
     "label": "Pool age",
     "risk": 66,
     "rawValue": 70,
     "rawUnit": "hours",
     "available": true,
     "note": "Pool age 70.0h."
    },
    {
     "key": "concentration",
     "label": "Holder concentration (top 10)",
     "risk": null,
     "rawValue": null,
     "rawUnit": "%",
     "available": false,
     "note": "Top-10 holder share unavailable (Analyst-level or not fetched)."
    },
    {
     "key": "sellPressure",
     "label": "Sell pressure (1h)",
     "risk": 20,
     "rawValue": 0.502,
     "rawUnit": "share",
     "available": true,
     "note": "50% of 1h trades are sells."
    },
    {
     "key": "authority",
     "label": "Token authorities",
     "risk": null,
     "rawValue": null,
     "rawUnit": "mint/freeze",
     "available": false,
     "note": "Authority status not verified this cycle."
    },
    {
     "key": "fdvGap",
     "label": "FDV/liquidity gap",
     "risk": 17,
     "rawValue": 14.3,
     "rawUnit": "ratio",
     "available": true,
     "note": "FDV is 14x reserve."
    }
   ],
   "confidenceBand": "medium",
   "confidenceFactors": [
    {
     "factor": "gate_evidence_completeness",
     "points": 24.8,
     "maxPoints": 35,
     "note": "71% of Risk Gate rules have direct evidence."
    },
    {
     "factor": "core_pool_fields",
     "points": 20,
     "maxPoints": 20,
     "note": "8/8 core pool fields present."
    },
    {
     "factor": "token_enrichment",
     "points": 0,
     "maxPoints": 20,
     "note": "No token info this cycle."
    },
    {
     "factor": "ledger_backing",
     "points": 10,
     "maxPoints": 10,
     "note": "4 hashed ledger snapshots back this analysis."
    },
    {
     "factor": "cross_window_consistency",
     "points": 15,
     "maxPoints": 15,
     "note": "Price direction agreement across windows: 100%."
    }
   ],
   "conclusionsRefused": false,
   "briefId": "brief_cycle_2026-12-12T10-07-55-150Z_HdngvFTY",
   "ledgerRefs": [
    "led_8247ee57",
    "led_a1b511ff",
    "led_74fc6b56",
    "led_5a5b6af0"
   ],
   "rules": [
    {
     "rule": "liquidity_depth",
     "status": "WARN",
     "points": 7,
     "maxPoints": 20,
     "reason": "Reserve $103911 is moderate ($50k–$250k).",
     "evidence": "reserve_in_usd=103911.4431"
    },
    {
     "rule": "volume_liquidity_churn",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "1h volume/reserve = 0.42 (< 0.5).",
     "evidence": "ratio=0.422"
    },
    {
     "rule": "price_volatility_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 15,
     "reason": "|1h move| = 2.8% (< 10%).",
     "evidence": "h1=2.782"
    },
    {
     "rule": "pool_age",
     "status": "WARN",
     "points": 10,
     "maxPoints": 15,
     "reason": "Pool age 70.0h (1–7d) — very short track record.",
     "evidence": "created=2026-12-09T12:10:13Z"
    },
    {
     "rule": "sell_pressure_h1",
     "status": "PASS",
     "points": 0,
     "maxPoints": 10,
     "reason": "Sell share 50% (< 55%).",
     "evidence": "sell_share=0.502"
    },
    {
     "rule": "token_authorities",
     "status": "UNKNOWN",
     "points": 8,
     "maxPoints": 15,
     "reason": "Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
     "evidence": "token_info rawAvailable=false authorityKnown=false"
    },
    {
     "rule": "gt_score_holders",
     "status": "UNKNOWN",
     "points": 5,
     "maxPoints": 10,
     "reason": "GT Score / holder concentration not verified (Analyst-level data may be required).",
     "evidence": "gt=null topHoldersPct=null"
    }
   ],
   "insufficient": [
    "token_authorities: Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
    "gt_score_holders: GT Score / holder concentration not verified (Analyst-level data may be required).",
    "Token info (authorities, GT Score, holders) was not retrieved this cycle — authority and concentration risk remain unverified.",
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "token info not retrieved (authorities, GT Score, holders unverified)",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ]
  }
 ],
 "evidence": [
  {
   "id": "led_8247ee57",
   "label": "/onchain/networks/solana/trending_pools",
   "endpoint": "GET /onchain/networks/solana/trending_pools?duration=1h",
   "timestamp": "2026-12-12T10:07:59.568Z",
   "sha256": "549fa580ed7e01ec2cb1e4be59016b0e55c23aa7b39e4efd61efebb73420a147",
   "methodology": "CoinGecko onchain Solana pools: trending_pools(duration=1h), pools(sort=h24_volume_usd_desc), new_pools; include=base_token,quote_token,dex. Raw payloads hashed SHA-256 over canonical JSON.",
   "verified": true,
   "transport": "coingecko-mcp-keyless",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "payloadBytes": 41135,
   "payload": {
    "data": [
     {
      "id": "solana_12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0007016237953689490818331574927631902578862293973800876414765407",
       "base_token_price_native_currency": "0.0000121255958257391",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00001212559583",
       "quote_token_price_base_token": "82470.1741977324",
       "address": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
       "name": "BEAT / SOL",
       "pool_created_at": "2026-12-12T05:15:17Z",
       "fdv_usd": "628468.26314011",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-2.081",
        "m15": "-1.582",
        "m30": "-3.968",
        "h1": "7.312",
        "h6": "2543.458",
        "h24": "2543.458"
       },
       "transactions": {
        "m5": {
         "buys": 166,
         "sells": 101,
         "buyers": 40,
         "sellers": 28,
         "unique_traders": 65
        },
        "m15": {
         "buys": 717,
         "sells": 503,
         "buyers": 155,
         "sellers": 95,
         "unique_traders": 224
        },
        "m30": {
         "buys": 1538,
         "sells": 1232,
         "buyers": 312,
         "sellers": 247,
         "unique_traders": 486
        },
        "h1": {
         "buys": 3562,
         "sells": 2829,
         "buyers": 673,
         "sellers": 610,
         "unique_traders": 1056
        },
        "h6": {
         "buys": 68879,
         "sells": 57013,
         "buyers": 8829,
         "sellers": 6995,
         "unique_traders": 9993
        },
        "h24": {
         "buys": 68879,
         "sells": 57013,
         "buyers": 8829,
         "sellers": 6995,
         "unique_traders": 9993
        }
       },
       "volume_usd": {
        "m5": "8003.4360218546",
        "m15": "38016.1006153177",
        "m30": "93884.2650381997",
        "h1": "236322.609938047",
        "h6": "5889447.78060484",
        "h24": "5889447.78060484"
       },
       "reserve_in_usd": "64413.6271"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8B6TGc74ooqE7s91rkbwF95oWpbsVR5qRAufEh8NyYPg",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000009340732792767966570296760308585499006690027760594750801535602",
       "base_token_price_native_currency": "0.000000164676084317636",
       "quote_token_price_usd": "57.961629250067275702547217961728423756343771468",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000001646760843",
       "quote_token_price_base_token": "6072527.19266233",
       "address": "8B6TGc74ooqE7s91rkbwF95oWpbsVR5qRAufEh8NyYPg",
       "name": "WDOG / SOL",
       "pool_created_at": "2026-12-12T07:58:54Z",
       "fdv_usd": "9540.5267099279",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-8.639",
        "m15": "74.127",
        "m30": "67.12",
        "h1": "-24.491",
        "h6": "-64.08",
        "h24": "-64.08"
       },
       "transactions": {
        "m5": {
         "buys": 24,
         "sells": 12,
         "buyers": 12,
         "sellers": 6,
         "unique_traders": 17
        },
        "m15": {
         "buys": 112,
         "sells": 77,
         "buyers": 42,
         "sellers": 31,
         "unique_traders": 53
        },
        "m30": {
         "buys": 221,
         "sells": 155,
         "buyers": 65,
         "sellers": 53,
         "unique_traders": 83
        },
        "h1": {
         "buys": 589,
         "sells": 500,
         "buyers": 121,
         "sellers": 145,
         "unique_traders": 194
        },
        "h6": {
         "buys": 4204,
         "sells": 3107,
         "buyers": 978,
         "sellers": 874,
         "unique_traders": 1054
        },
        "h24": {
         "buys": 4204,
         "sells": 3107,
         "buyers": 978,
         "sellers": 874,
         "unique_traders": 1054
        }
       },
       "volume_usd": {
        "m5": "304.2876205499",
        "m15": "2663.8754925745",
        "m30": "4680.6973682651",
        "h1": "12948.5135079457",
        "h6": "164812.77658949",
        "h24": "164812.77658949"
       },
       "reserve_in_usd": "5309.4948"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_2j4aTp4AkEFGmPcAHyyRnJuMnzpZyV3kdUFnfrP2r2nQ",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00243655407695101462828358718268594064746879234446082292748733582",
       "base_token_price_native_currency": "0.0000419772923634204",
       "quote_token_price_usd": "57.938901101158751581130597767692747733973823299",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00004197729236",
       "quote_token_price_base_token": "23822.4035829289",
       "address": "A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq",
       "name": "Punch / SOL",
       "pool_created_at": "2026-02-05T09:01:05Z",
       "fdv_usd": "2435780.04905443",
       "market_cap_usd": "2435780.04999388",
       "price_change_percentage": {
        "m5": "-0.409",
        "m15": "1.355",
        "m30": "2.481",
        "h1": "0.719",
        "h6": "-22.492",
        "h24": "-53.657"
       },
       "transactions": {
        "m5": {
         "buys": 8,
         "sells": 4,
         "buyers": 5,
         "sellers": 4,
         "unique_traders": 8
        },
        "m15": {
         "buys": 28,
         "sells": 28,
         "buyers": 20,
         "sellers": 23,
         "unique_traders": 41
        },
        "m30": {
         "buys": 92,
         "sells": 62,
         "buyers": 51,
         "sellers": 49,
         "unique_traders": 94
        },
        "h1": {
         "buys": 211,
         "sells": 181,
         "buyers": 125,
         "sellers": 135,
         "unique_traders": 241
        },
        "h6": {
         "buys": 2996,
         "sells": 2151,
         "buyers": 1040,
         "sellers": 1071,
         "unique_traders": 1665
        },
        "h24": {
         "buys": 50283,
         "sells": 36607,
         "buyers": 11725,
         "sellers": 10571,
         "unique_traders": 15605
        }
       },
       "volume_usd": {
        "m5": "1527.6919288814",
        "m15": "6140.6992120237",
        "m30": "15777.6600528091",
        "h1": "37972.6718119661",
        "h6": "544702.465954768",
        "h24": "7950672.70040199"
       },
       "reserve_in_usd": "339857.7159"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0016544529330113264447297629440291525227264183463548790929925903",
       "base_token_price_native_currency": "0.0000280984790790782",
       "quote_token_price_usd": "121.6189876140584294463645645781311003464857428420474522259974",
       "quote_token_price_native_currency": "2.09822978723404",
       "base_token_price_quote_token": "0.00001339151663",
       "quote_token_price_base_token": "74674.1409500829",
       "address": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
       "name": "CALYPSO / ANT",
       "pool_created_at": "2026-12-11T20:10:12Z",
       "fdv_usd": "1623269.44552238",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-1.626",
        "m15": "-5.874",
        "m30": "-3.414",
        "h1": "-5.148",
        "h6": "5.603",
        "h24": "3902.762"
       },
       "transactions": {
        "m5": {
         "buys": 28,
         "sells": 15,
         "buyers": 18,
         "sellers": 13,
         "unique_traders": 28
        },
        "m15": {
         "buys": 85,
         "sells": 86,
         "buyers": 54,
         "sellers": 64,
         "unique_traders": 111
        },
        "m30": {
         "buys": 354,
         "sells": 316,
         "buyers": 206,
         "sellers": 179,
         "unique_traders": 331
        },
        "h1": {
         "buys": 646,
         "sells": 543,
         "buyers": 346,
         "sellers": 329,
         "unique_traders": 564
        },
        "h6": {
         "buys": 4866,
         "sells": 4774,
         "buyers": 1716,
         "sellers": 1772,
         "unique_traders": 2660
        },
        "h24": {
         "buys": 59121,
         "sells": 50199,
         "buyers": 12460,
         "sellers": 10137,
         "unique_traders": 14177
        }
       },
       "volume_usd": {
        "m5": "2068.6018382246",
        "m15": "9096.2076335751",
        "m30": "62091.2539912675",
        "h1": "103248.642201655",
        "h6": "910023.16650978",
        "h24": "7085278.76462762"
       },
       "reserve_in_usd": "131651.5939"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "64.163466884432522916320338039953957781600725",
       "base_token_price_native_currency": "1.11011294553105",
       "quote_token_price_usd": "57.787113020959137686034967575",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "1.1101129455",
       "quote_token_price_base_token": "0.9008092411",
       "address": "3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
       "name": "PSOL / SOL",
       "pool_created_at": "2025-05-06T22:48:04Z",
       "fdv_usd": "96918348.0786402",
       "market_cap_usd": "96921651.3735643",
       "price_change_percentage": {
        "m5": "0.004",
        "m15": "0.019",
        "m30": "-0.015",
        "h1": "-0.204",
        "h6": "-0.003",
        "h24": "0.614"
       },
       "transactions": {
        "m5": {
         "buys": 133,
         "sells": 132,
         "buyers": 99,
         "sellers": 93,
         "unique_traders": 115
        },
        "m15": {
         "buys": 304,
         "sells": 288,
         "buyers": 185,
         "sellers": 181,
         "unique_traders": 232
        },
        "m30": {
         "buys": 705,
         "sells": 548,
         "buyers": 319,
         "sellers": 302,
         "unique_traders": 385
        },
        "h1": {
         "buys": 1490,
         "sells": 1040,
         "buyers": 562,
         "sellers": 474,
         "unique_traders": 621
        },
        "h6": {
         "buys": 2846,
         "sells": 2290,
         "buyers": 1054,
         "sellers": 956,
         "unique_traders": 1139
        },
        "h24": {
         "buys": 5769,
         "sells": 4398,
         "buyers": 2354,
         "sellers": 2071,
         "unique_traders": 2536
        }
       },
       "volume_usd": {
        "m5": "11031.7332516012",
        "m15": "22202.1146108843",
        "m30": "47308.1195013029",
        "h1": "110772.069807246",
        "h6": "192355.800637749",
        "h24": "347047.237521892"
       },
       "reserve_in_usd": "786642.061"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "orca",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00131337204998036974383067560520904718500502983036296448133593856",
       "base_token_price_native_currency": "0.000022601812425334",
       "quote_token_price_usd": "1.0020745072805879075288796265572479005847374228444417872494496",
       "quote_token_price_native_currency": "0.0172878828802081",
       "base_token_price_quote_token": "0.001307378849",
       "quote_token_price_base_token": "764.8892290085",
       "address": "5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
       "name": "DOOD / USDC",
       "pool_created_at": "2025-05-09T13:00:11Z",
       "fdv_usd": "13081019.4653459",
       "market_cap_usd": "10203593.0958",
       "price_change_percentage": {
        "m5": "1.161",
        "m15": "7.276",
        "m30": "10.57",
        "h1": "10.37",
        "h6": "25.441",
        "h24": "24.383"
       },
       "transactions": {
        "m5": {
         "buys": 19,
         "sells": 69,
         "buyers": 3,
         "sellers": 30,
         "unique_traders": 31
        },
        "m15": {
         "buys": 128,
         "sells": 310,
         "buyers": 23,
         "sellers": 74,
         "unique_traders": 83
        },
        "m30": {
         "buys": 247,
         "sells": 481,
         "buyers": 49,
         "sellers": 93,
         "unique_traders": 117
        },
        "h1": {
         "buys": 459,
         "sells": 796,
         "buyers": 91,
         "sellers": 119,
         "unique_traders": 167
        },
        "h6": {
         "buys": 2124,
         "sells": 3136,
         "buyers": 285,
         "sellers": 318,
         "unique_traders": 481
        },
        "h24": {
         "buys": 2306,
         "sells": 3433,
         "buyers": 310,
         "sellers": 360,
         "unique_traders": 548
        }
       },
       "volume_usd": {
        "m5": "4577.8116109136",
        "m15": "26442.3947823842",
        "m30": "49128.5372301739",
        "h1": "94820.5827364322",
        "h6": "427803.127524346",
        "h24": "455064.579130732"
       },
       "reserve_in_usd": "479620.348"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "raydium",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_ASrKL2w883y9oB4XWvhmFcEnQGXwV5WPjEvRe3D7SVBR",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000045516999489889172893063756846132366219157448708582425352345624",
       "base_token_price_native_currency": "0.000000800763220650737",
       "quote_token_price_usd": "57.824060881382740812868469534848925950163859505",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000008007632207",
       "quote_token_price_base_token": "1248808.60435542",
       "address": "ASrKL2w883y9oB4XWvhmFcEnQGXwV5WPjEvRe3D7SVBR",
       "name": "にくまる / SOL",
       "pool_created_at": "2026-11-19T06:34:17Z",
       "fdv_usd": "43536.2843158455",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "-7.085",
        "h24": "22.263"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "h1": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "h6": {
         "buys": 12,
         "sells": 19,
         "buyers": 12,
         "sellers": 16,
         "unique_traders": 22
        },
        "h24": {
         "buys": 141,
         "sells": 108,
         "buyers": 91,
         "sellers": 83,
         "unique_traders": 129
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "26.5541860102",
        "h1": "26.5541860102",
        "h6": "603.1850144779",
        "h24": "6269.5567466137"
       },
       "reserve_in_usd": "12886.8302"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_DzKbm41ZuztSpwjddZJ9LnKfPm8fgHEheiqQBxKK2PCn",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_x3XWNByWbgyPm5BzbuXizEzXJptKmzzYQnKFooncAtS",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00009326471853033957357242748749412815421277842761080495023425805",
       "base_token_price_native_currency": "0.00000163099012038225",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000163099012",
       "quote_token_price_base_token": "613124.498734323",
       "address": "x3XWNByWbgyPm5BzbuXizEzXJptKmzzYQnKFooncAtS",
       "name": "CLAVICULAR / SOL",
       "pool_created_at": "2026-12-12T06:26:50Z",
       "fdv_usd": "89710.7301879213",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "3.716",
        "m15": "-3.401",
        "m30": "-10.427",
        "h1": "7.643",
        "h6": "297.215",
        "h24": "297.215"
       },
       "transactions": {
        "m5": {
         "buys": 384,
         "sells": 211,
         "buyers": 160,
         "sellers": 84,
         "unique_traders": 238
        },
        "m15": {
         "buys": 1611,
         "sells": 1056,
         "buyers": 689,
         "sellers": 345,
         "unique_traders": 995
        },
        "m30": {
         "buys": 3567,
         "sells": 2252,
         "buyers": 1503,
         "sellers": 916,
         "unique_traders": 1982
        },
        "h1": {
         "buys": 7739,
         "sells": 4441,
         "buyers": 2547,
         "sellers": 1613,
         "unique_traders": 2965
        },
        "h6": {
         "buys": 49662,
         "sells": 24013,
         "buyers": 19509,
         "sellers": 8315,
         "unique_traders": 19557
        },
        "h24": {
         "buys": 49662,
         "sells": 24013,
         "buyers": 19509,
         "sellers": 8315,
         "unique_traders": 19557
        }
       },
       "volume_usd": {
        "m5": "1061.5592530985",
        "m15": "4813.336271274",
        "m30": "10913.1964548023",
        "h1": "21954.251326588",
        "h6": "373483.412371663",
        "h24": "373483.412371663"
       },
       "reserve_in_usd": "36483.8592"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_9PxF6VF37Pz4zmmQTsDTxxGbyjDN8WacqSieCTftpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00154588723722041518104280636902761635176383113535380704051472",
       "base_token_price_native_currency": "0.0000268360766508689",
       "quote_token_price_usd": "57.938896304014699029523329871756065733175628785",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00002683607665",
       "quote_token_price_base_token": "37263.271118568",
       "address": "HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo",
       "name": "TWO / SOL",
       "pool_created_at": "2026-12-09T12:10:13Z",
       "fdv_usd": "1482430.10737155",
       "market_cap_usd": "1482430.11053185",
       "price_change_percentage": {
        "m5": "3.737",
        "m15": "5.214",
        "m30": "15.028",
        "h1": "2.782",
        "h6": "33.337",
        "h24": "112.103"
       },
       "transactions": {
        "m5": {
         "buys": 15,
         "sells": 11,
         "buyers": 11,
         "sellers": 11,
         "unique_traders": 19
        },
        "m15": {
         "buys": 63,
         "sells": 52,
         "buyers": 44,
         "sellers": 44,
         "unique_traders": 78
        },
        "m30": {
         "buys": 131,
         "sells": 126,
         "buyers": 77,
         "sellers": 81,
         "unique_traders": 141
        },
        "h1": {
         "buys": 254,
         "sells": 256,
         "buyers": 138,
         "sellers": 139,
         "unique_traders": 230
        },
        "h6": {
         "buys": 1391,
         "sells": 1362,
         "buyers": 522,
         "sellers": 616,
         "unique_traders": 899
        },
        "h24": {
         "buys": 12319,
         "sells": 11743,
         "buyers": 3122,
         "sellers": 3438,
         "unique_traders": 4798
        }
       },
       "volume_usd": {
        "m5": "3381.0375048276",
        "m15": "10855.069491913",
        "m30": "20382.9114385322",
        "h1": "43823.5385584264",
        "h6": "223811.088809807",
        "h24": "1737777.82095658"
       },
       "reserve_in_usd": "103911.4431"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_DRAf8QxQY86h7yeHdo9GytXAF6GoTTT8oZjknwXV6dCS",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000704716014022708750663872071190067120924757236992081911310549",
       "base_token_price_native_currency": "0.0000122625904326442",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00001226259043",
       "quote_token_price_base_token": "81548.8379468259",
       "address": "DRAf8QxQY86h7yeHdo9GytXAF6GoTTT8oZjknwXV6dCS",
       "name": "PENGUIN / SOL",
       "pool_created_at": "2026-01-16T19:29:12Z",
       "fdv_usd": "707623.394666755",
       "market_cap_usd": "707623.394666755",
       "price_change_percentage": {
        "m5": "-1.734",
        "m15": "-7.653",
        "m30": "-13.309",
        "h1": "12.041",
        "h6": "32.429",
        "h24": "44.468"
       },
       "transactions": {
        "m5": {
         "buys": 2,
         "sells": 5,
         "buyers": 2,
         "sellers": 3,
         "unique_traders": 5
        },
        "m15": {
         "buys": 59,
         "sells": 25,
         "buyers": 27,
         "sellers": 21,
         "unique_traders": 46
        },
        "m30": {
         "buys": 147,
         "sells": 79,
         "buyers": 67,
         "sellers": 66,
         "unique_traders": 117
        },
        "h1": {
         "buys": 283,
         "sells": 226,
         "buyers": 127,
         "sellers": 136,
         "unique_traders": 229
        },
        "h6": {
         "buys": 483,
         "sells": 483,
         "buyers": 239,
         "sellers": 318,
         "unique_traders": 450
        },
        "h24": {
         "buys": 3744,
         "sells": 3056,
         "buyers": 1476,
         "sellers": 1230,
         "unique_traders": 1790
        }
       },
       "volume_usd": {
        "m5": "340.5507817434",
        "m15": "4983.4275158554",
        "m30": "15781.2549580933",
        "h1": "42297.9812332281",
        "h6": "77451.8557193759",
        "h24": "512753.873768777"
       },
       "reserve_in_usd": "145287.6537"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00130094647340216674395860192733678317575473382208504099291276904",
       "base_token_price_native_currency": "0.0000224005861274547",
       "quote_token_price_usd": "57.963405849251342633051018789456760181972758668",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00002240058613",
       "quote_token_price_base_token": "44641.6890303766",
       "address": "BUMh6YebpBvAh4by4oTGJUvzQ9CvH6dqPgrZvXFDMwC1",
       "name": "AgenC / SOL",
       "pool_created_at": "2026-05-01T00:05:27Z",
       "fdv_usd": "1298020.61286674",
       "market_cap_usd": "1298020.61286674",
       "price_change_percentage": {
        "m5": "-1.215",
        "m15": "-0.285",
        "m30": "-2.749",
        "h1": "-9.23",
        "h6": "13.174",
        "h24": "9.539"
       },
       "transactions": {
        "m5": {
         "buys": 13,
         "sells": 3,
         "buyers": 11,
         "sellers": 2,
         "unique_traders": 13
        },
        "m15": {
         "buys": 58,
         "sells": 28,
         "buyers": 36,
         "sellers": 20,
         "unique_traders": 48
        },
        "m30": {
         "buys": 160,
         "sells": 70,
         "buyers": 73,
         "sellers": 52,
         "unique_traders": 110
        },
        "h1": {
         "buys": 541,
         "sells": 328,
         "buyers": 190,
         "sellers": 168,
         "unique_traders": 268
        },
        "h6": {
         "buys": 2032,
         "sells": 1312,
         "buyers": 640,
         "sellers": 543,
         "unique_traders": 740
        },
        "h24": {
         "buys": 3144,
         "sells": 1699,
         "buyers": 889,
         "sellers": 682,
         "unique_traders": 1055
        }
       },
       "volume_usd": {
        "m5": "898.7396509153",
        "m15": "4105.4708625888",
        "m30": "7763.0251005551",
        "h1": "37449.8389313659",
        "h6": "124245.88421445",
        "h24": "165755.863578683"
       },
       "reserve_in_usd": "133549.9336"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00238254647529046400512156158052329166646944339010263043239287698",
       "base_token_price_native_currency": "0.0000414846192924653",
       "quote_token_price_usd": "57.961629394775802297109974360879755350983534767",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00004148461929",
       "quote_token_price_base_token": "24105.3194426115",
       "address": "HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
       "name": "JOB / SOL",
       "pool_created_at": "2026-10-27T19:13:28Z",
       "fdv_usd": "2321893.07001925",
       "market_cap_usd": "2321927.46743915",
       "price_change_percentage": {
        "m5": "-0.304",
        "m15": "2.772",
        "m30": "2.189",
        "h1": "-11.064",
        "h6": "-10.712",
        "h24": "-10.992"
       },
       "transactions": {
        "m5": {
         "buys": 21,
         "sells": 15,
         "buyers": 18,
         "sellers": 14,
         "unique_traders": 28
        },
        "m15": {
         "buys": 85,
         "sells": 82,
         "buyers": 46,
         "sellers": 59,
         "unique_traders": 70
        },
        "m30": {
         "buys": 218,
         "sells": 186,
         "buyers": 87,
         "sellers": 90,
         "unique_traders": 112
        },
        "h1": {
         "buys": 512,
         "sells": 391,
         "buyers": 143,
         "sellers": 120,
         "unique_traders": 173
        },
        "h6": {
         "buys": 2874,
         "sells": 1922,
         "buyers": 204,
         "sellers": 184,
         "unique_traders": 248
        },
        "h24": {
         "buys": 10244,
         "sells": 7757,
         "buyers": 334,
         "sellers": 401,
         "unique_traders": 504
        }
       },
       "volume_usd": {
        "m5": "1235.8689020078",
        "m15": "11751.2496841046",
        "m30": "36109.3518532158",
        "h1": "89760.9877546532",
        "h6": "301037.98595467",
        "h24": "1001972.75801651"
       },
       "reserve_in_usd": "174971.2413"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_9m6cYJ8dd26Smzh35qDvFjkyqvMWYw1CwG5R5F7xWg9Q",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "69.30617699286279187684468014911492271707232",
       "base_token_price_native_currency": "1.19974841639268",
       "quote_token_price_usd": "57.76725857346621719664072648",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "1.1997484164",
       "quote_token_price_base_token": "0.8335080808",
       "address": "9m6cYJ8dd26Smzh35qDvFjkyqvMWYw1CwG5R5F7xWg9Q",
       "name": "hSOL / SOL",
       "pool_created_at": "2026-11-10T14:48:25Z",
       "fdv_usd": "30785995.3326538",
       "market_cap_usd": "30785995.3326538",
       "price_change_percentage": {
        "m5": "0",
        "m15": "-0.014",
        "m30": "-0.003",
        "h1": "1.771",
        "h6": "0.071",
        "h24": "0.558"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 5,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m30": {
         "buys": 175,
         "sells": 390,
         "buyers": 91,
         "sellers": 164,
         "unique_traders": 168
        },
        "h1": {
         "buys": 703,
         "sells": 635,
         "buyers": 231,
         "sellers": 247,
         "unique_traders": 257
        },
        "h6": {
         "buys": 712,
         "sells": 643,
         "buyers": 235,
         "sellers": 255,
         "unique_traders": 266
        },
        "h24": {
         "buys": 3266,
         "sells": 2397,
         "buyers": 1085,
         "sellers": 1079,
         "unique_traders": 1160
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.2859668303",
        "m30": "13632.3056971569",
        "h1": "41074.0719774129",
        "h6": "41574.8743407511",
        "h24": "173041.24281277"
       },
       "reserve_in_usd": "1120681.2102"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_he1iusmfkpAdwvxLNGV8Y1iSbj4rUy6yMhEA3fotn9A",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "raydium-clmm",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00006188679963156008879074411629932917629151221256426609671492804",
       "base_token_price_native_currency": "0.00000106074705718429",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001060747057",
       "quote_token_price_base_token": "942731.816437426",
       "address": "31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
       "name": "QOGE / SOL",
       "pool_created_at": "2026-12-12T04:39:40Z",
       "fdv_usd": "59541.5961775136",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.692",
        "m15": "2.298",
        "m30": "8.399",
        "h1": "16.645",
        "h6": "104.676",
        "h24": "104.676"
       },
       "transactions": {
        "m5": {
         "buys": 269,
         "sells": 286,
         "buyers": 166,
         "sellers": 175,
         "unique_traders": 318
        },
        "m15": {
         "buys": 1368,
         "sells": 1406,
         "buyers": 753,
         "sellers": 741,
         "unique_traders": 957
        },
        "m30": {
         "buys": 2901,
         "sells": 2979,
         "buyers": 1580,
         "sellers": 1520,
         "unique_traders": 1842
        },
        "h1": {
         "buys": 6059,
         "sells": 6162,
         "buyers": 3104,
         "sellers": 3014,
         "unique_traders": 3262
        },
        "h6": {
         "buys": 32042,
         "sells": 32053,
         "buyers": 3379,
         "sellers": 3341,
         "unique_traders": 3390
        },
        "h24": {
         "buys": 32042,
         "sells": 32053,
         "buyers": 3379,
         "sellers": 3341,
         "unique_traders": 3390
        }
       },
       "volume_usd": {
        "m5": "8838.548734394",
        "m15": "48527.1818985183",
        "m30": "100430.977142103",
        "h1": "203905.335292857",
        "h6": "974915.294517413",
        "h24": "974915.294517413"
       },
       "reserve_in_usd": "47349.4109"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_5hDQW86UhYkaxjLA3zjvQ8iSsZzYAe2e9yU71RHhmC2Z",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000762426973584688046010942123188299810038159587679221420547933",
       "base_token_price_native_currency": "0.00000131453105743472",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001314531057",
       "quote_token_price_base_token": "760727.557058621",
       "address": "5hDQW86UhYkaxjLA3zjvQ8iSsZzYAe2e9yU71RHhmC2Z",
       "name": "QRL / SOL",
       "pool_created_at": "2026-12-12T08:34:51Z",
       "fdv_usd": "75461.75178",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-0.297",
        "m15": "3.972",
        "m30": "9.592",
        "h1": "22.192",
        "h6": "42.701",
        "h24": "42.701"
       },
       "transactions": {
        "m5": {
         "buys": 443,
         "sells": 225,
         "buyers": 207,
         "sellers": 10,
         "unique_traders": 207
        },
        "m15": {
         "buys": 2008,
         "sells": 1020,
         "buyers": 809,
         "sellers": 10,
         "unique_traders": 809
        },
        "m30": {
         "buys": 4368,
         "sells": 2235,
         "buyers": 1586,
         "sellers": 12,
         "unique_traders": 1588
        },
        "h1": {
         "buys": 9095,
         "sells": 4670,
         "buyers": 2007,
         "sellers": 13,
         "unique_traders": 2010
        },
        "h6": {
         "buys": 14681,
         "sells": 7545,
         "buyers": 2022,
         "sellers": 15,
         "unique_traders": 2022
        },
        "h24": {
         "buys": 14681,
         "sells": 7545,
         "buyers": 2022,
         "sellers": 15,
         "unique_traders": 2022
        }
       },
       "volume_usd": {
        "m5": "298746.896448767",
        "m15": "1353010.78952525",
        "m30": "2959644.306084",
        "h1": "6183670.92156473",
        "h6": "9982330.78588855",
        "h24": "9982330.78588855"
       },
       "reserve_in_usd": "130162.6058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_DNbigxWkHfPoV3e2VXgdAFD1vNHu1tkhNB7qBxYAUFgc",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000501741764100075525069783356880485125177069261501061576309135055",
       "base_token_price_native_currency": "0.00000865631966303987",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000008656319663",
       "quote_token_price_base_token": "115522.536011433",
       "address": "DNbigxWkHfPoV3e2VXgdAFD1vNHu1tkhNB7qBxYAUFgc",
       "name": "FUNNY / SOL",
       "pool_created_at": "2026-12-01T14:40:19Z",
       "fdv_usd": "478775.029562658",
       "market_cap_usd": "478775.045631782",
       "price_change_percentage": {
        "m5": "0.343",
        "m15": "1.16",
        "m30": "8.761",
        "h1": "13.605",
        "h6": "18.662",
        "h24": "6.193"
       },
       "transactions": {
        "m5": {
         "buys": 85,
         "sells": 79,
         "buyers": 85,
         "sellers": 79,
         "unique_traders": 89
        },
        "m15": {
         "buys": 385,
         "sells": 368,
         "buyers": 385,
         "sellers": 368,
         "unique_traders": 396
        },
        "m30": {
         "buys": 834,
         "sells": 796,
         "buyers": 831,
         "sellers": 796,
         "unique_traders": 847
        },
        "h1": {
         "buys": 1737,
         "sells": 1655,
         "buyers": 1732,
         "sellers": 1653,
         "unique_traders": 1762
        },
        "h6": {
         "buys": 10382,
         "sells": 10077,
         "buyers": 10372,
         "sellers": 10070,
         "unique_traders": 10486
        },
        "h24": {
         "buys": 41616,
         "sells": 40553,
         "buyers": 41478,
         "sellers": 40327,
         "unique_traders": 42056
        }
       },
       "volume_usd": {
        "m5": "344.2509909289",
        "m15": "848.8730878563",
        "m30": "2173.9885216406",
        "h1": "3619.2070669902",
        "h6": "9199.1599826481",
        "h24": "51811.5647049157"
       },
       "reserve_in_usd": "45610.7048"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_GVzhPxhxLNBvV7jQJBBa5RvzGexxm6PxcE2NGohLpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.8361185964630144048292265696865599679652665",
       "base_token_price_native_currency": "0.0142953481837187",
       "quote_token_price_usd": "57.787113020959137686034967575",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.01429534818",
       "quote_token_price_base_token": "69.952825713",
       "address": "FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
       "name": "FRONTIER / SOL",
       "pool_created_at": "2026-10-15T18:26:00Z",
       "fdv_usd": "209378.333017052",
       "market_cap_usd": "202542.589510528",
       "price_change_percentage": {
        "m5": "1.14",
        "m15": "1.043",
        "m30": "1.556",
        "h1": "0.468",
        "h6": "0.457",
        "h24": "5.655"
       },
       "transactions": {
        "m5": {
         "buys": 26,
         "sells": 44,
         "buyers": 16,
         "sellers": 28,
         "unique_traders": 37
        },
        "m15": {
         "buys": 219,
         "sells": 184,
         "buyers": 92,
         "sellers": 136,
         "unique_traders": 176
        },
        "m30": {
         "buys": 1071,
         "sells": 904,
         "buyers": 381,
         "sellers": 339,
         "unique_traders": 431
        },
        "h1": {
         "buys": 1082,
         "sells": 940,
         "buyers": 387,
         "sellers": 364,
         "unique_traders": 459
        },
        "h6": {
         "buys": 1382,
         "sells": 1465,
         "buyers": 552,
         "sellers": 677,
         "unique_traders": 824
        },
        "h24": {
         "buys": 20691,
         "sells": 21128,
         "buyers": 5310,
         "sellers": 4984,
         "unique_traders": 6076
        }
       },
       "volume_usd": {
        "m5": "1640.7488606065",
        "m15": "9210.3269071743",
        "m30": "55066.2592564794",
        "h1": "57537.5171879498",
        "h6": "104997.698121023",
        "h24": "1600505.5387921"
       },
       "reserve_in_usd": "62564.1318"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_58QyXQ1UDgHh64EiTsCeevVM9cLPqBDNf3qZE6EdfUhZ",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "raydium-clmm",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_662qnLADjkNAapPs4JKfYG5Y1QYTBNrVGMR6A9qfAMCp",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000533061182155249955212339391086750007682237741162569579126636532",
       "base_token_price_native_currency": "0.000000917940516018838",
       "quote_token_price_usd": "57.961629250067275702547217961728423756343771468",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000000917940516",
       "quote_token_price_base_token": "1089395.20867546",
       "address": "662qnLADjkNAapPs4JKfYG5Y1QYTBNrVGMR6A9qfAMCp",
       "name": "2026 / SOL",
       "pool_created_at": "2026-12-12T08:58:31Z",
       "fdv_usd": "53581.42457",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "1.439",
        "m15": "4.148",
        "m30": "9.077",
        "h1": "16.785",
        "h6": "25.034",
        "h24": "25.034"
       },
       "transactions": {
        "m5": {
         "buys": 220,
         "sells": 186,
         "buyers": 20,
         "sellers": 20,
         "unique_traders": 20
        },
        "m15": {
         "buys": 1106,
         "sells": 953,
         "buyers": 21,
         "sellers": 21,
         "unique_traders": 21
        },
        "m30": {
         "buys": 2456,
         "sells": 2145,
         "buyers": 21,
         "sellers": 21,
         "unique_traders": 21
        },
        "h1": {
         "buys": 7186,
         "sells": 5180,
         "buyers": 1360,
         "sellers": 21,
         "unique_traders": 1360
        },
        "h6": {
         "buys": 9149,
         "sells": 6361,
         "buyers": 2007,
         "sellers": 26,
         "unique_traders": 2007
        },
        "h24": {
         "buys": 9149,
         "sells": 6361,
         "buyers": 2007,
         "sellers": 26,
         "unique_traders": 2007
        }
       },
       "volume_usd": {
        "m5": "150433.300302669",
        "m15": "783053.879446324",
        "m30": "1789205.87975164",
        "h1": "4452813.52934117",
        "h6": "5497011.29394237",
        "h24": "5497011.29394237"
       },
       "reserve_in_usd": "93815.8717"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_5zA7M7uxrTuUGGhXtFRaMxvKXbFGTmiBsUmguycgK15s",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000052960976710738350048190511242309004293614603454444579427295414",
       "base_token_price_native_currency": "0.000000923142902468175",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000009231429025",
       "quote_token_price_base_token": "1083255.90472107",
       "address": "5zA7M7uxrTuUGGhXtFRaMxvKXbFGTmiBsUmguycgK15s",
       "name": "QRL / SOL",
       "pool_created_at": "2026-12-12T09:07:26Z",
       "fdv_usd": "52888.59375",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.535",
        "m15": "6.092",
        "m30": "12.968",
        "h1": "35.192",
        "h6": "38.951",
        "h24": "38.951"
       },
       "transactions": {
        "m5": {
         "buys": 392,
         "sells": 269,
         "buyers": 102,
         "sellers": 21,
         "unique_traders": 102
        },
        "m15": {
         "buys": 1735,
         "sells": 1179,
         "buyers": 386,
         "sellers": 21,
         "unique_traders": 386
        },
        "m30": {
         "buys": 3372,
         "sells": 2242,
         "buyers": 761,
         "sellers": 21,
         "unique_traders": 761
        },
        "h1": {
         "buys": 6873,
         "sells": 4474,
         "buyers": 1585,
         "sellers": 23,
         "unique_traders": 1587
        },
        "h6": {
         "buys": 7149,
         "sells": 4638,
         "buyers": 1656,
         "sellers": 23,
         "unique_traders": 1656
        },
        "h24": {
         "buys": 7149,
         "sells": 4638,
         "buyers": 1656,
         "sellers": 23,
         "unique_traders": 1656
        }
       },
       "volume_usd": {
        "m5": "230061.622769538",
        "m15": "1006673.88381052",
        "m30": "1967962.8485868",
        "h1": "3856882.53099105",
        "h6": "3991618.67257202",
        "h24": "3991618.67257202"
       },
       "reserve_in_usd": "92716.1857"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0027159865800634632168768927434333757907837055908551359710664715",
       "base_token_price_native_currency": "0.0000468574131571129",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00004685741316",
       "quote_token_price_base_token": "21341.3403050442",
       "address": "4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
       "name": "PREDICT / SOL",
       "pool_created_at": "2026-12-11T13:32:19Z",
       "fdv_usd": "2717529.995",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.184",
        "m15": "1.303",
        "m30": "2.743",
        "h1": "8.61",
        "h6": "128.986",
        "h24": "5996.548"
       },
       "transactions": {
        "m5": {
         "buys": 201,
         "sells": 36,
         "buyers": 173,
         "sellers": 8,
         "unique_traders": 173
        },
        "m15": {
         "buys": 911,
         "sells": 154,
         "buyers": 765,
         "sellers": 8,
         "unique_traders": 765
        },
        "m30": {
         "buys": 2010,
         "sells": 367,
         "buyers": 1490,
         "sellers": 11,
         "unique_traders": 1490
        },
        "h1": {
         "buys": 4295,
         "sells": 895,
         "buyers": 2487,
         "sellers": 14,
         "unique_traders": 2488
        },
        "h6": {
         "buys": 28294,
         "sells": 7280,
         "buyers": 2931,
         "sellers": 27,
         "unique_traders": 2931
        },
        "h24": {
         "buys": 97739,
         "sells": 32866,
         "buyers": 2974,
         "sellers": 65,
         "unique_traders": 2974
        }
       },
       "volume_usd": {
        "m5": "39712.3429944719",
        "m15": "169931.489862981",
        "m30": "404791.805778215",
        "h1": "986737.216669448",
        "h6": "8048792.5523115",
        "h24": "35837526.4613505"
       },
       "reserve_in_usd": "193225.901"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     }
    ],
    "included": [
     {
      "id": "solana_3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump",
      "type": "token",
      "attributes": {
       "address": "3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump",
       "name": "Heartbeat",
       "symbol": "BEAT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/ydccg37chrfbx0035csqi1msfssd",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_So11111111111111111111111111111111111111112",
      "type": "token",
      "attributes": {
       "address": "So11111111111111111111111111111111111111112",
       "name": "Wrapped SOL",
       "symbol": "SOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989",
       "coingecko_coin_id": "wrapped-solana"
      }
     },
     {
      "id": "pumpswap",
      "type": "dex",
      "attributes": {
       "name": "PumpSwap"
      }
     },
     {
      "id": "solana_2j4aTp4AkEFGmPcAHyyRnJuMnzpZyV3kdUFnfrP2r2nQ",
      "type": "token",
      "attributes": {
       "address": "2j4aTp4AkEFGmPcAHyyRnJuMnzpZyV3kdUFnfrP2r2nQ",
       "name": "Wrapped Dog",
       "symbol": "WDOG",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/96zf7gpan69wcympr0e0pxnvi4lk",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
      "type": "token",
      "attributes": {
       "address": "NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
       "name": "パンチ",
       "symbol": "Punch",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102171922/large/resized-custom_%281%29.jpg?1770780738",
       "coingecko_coin_id": "punch-2"
      }
     },
     {
      "id": "solana_HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump",
      "type": "token",
      "attributes": {
       "address": "HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump",
       "name": "Claudeligula",
       "symbol": "CALYPSO",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/2qs2ipbm2ofsuqg95spbpojx9lou",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
      "type": "token",
      "attributes": {
       "address": "ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
       "name": "Anthropic - Backpack Securities",
       "symbol": "ANT",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
      "type": "token",
      "attributes": {
       "address": "pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
       "name": "Phantom Staked SOL",
       "symbol": "PSOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/55849/large/PSOL.png?1747410026",
       "coingecko_coin_id": "phantom-staked-sol"
      }
     },
     {
      "id": "orca",
      "type": "dex",
      "attributes": {
       "name": "Orca"
      }
     },
     {
      "id": "solana_DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV",
      "type": "token",
      "attributes": {
       "address": "DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV",
       "name": "Doodles",
       "symbol": "DOOD",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/54399/large/dood.png?1774374789",
       "coingecko_coin_id": "doodles"
      }
     },
     {
      "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
      "type": "token",
      "attributes": {
       "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
       "name": "USD Coin",
       "symbol": "USDC",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/6319/large/USDC.png?1769615602",
       "coingecko_coin_id": "usd-coin"
      }
     },
     {
      "id": "raydium",
      "type": "dex",
      "attributes": {
       "name": "Raydium"
      }
     },
     {
      "id": "solana_DzKbm41ZuztSpwjddZJ9LnKfPm8fgHEheiqQBxKK2PCn",
      "type": "token",
      "attributes": {
       "address": "DzKbm41ZuztSpwjddZJ9LnKfPm8fgHEheiqQBxKK2PCn",
       "name": "Nikumaru",
       "symbol": "にくまる",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/p1l0vq5lyxkqfqfwrc2aglssqqrr",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_9PxF6VF37Pz4zmmQTsDTxxGbyjDN8WacqSieCTftpump",
      "type": "token",
      "attributes": {
       "address": "9PxF6VF37Pz4zmmQTsDTxxGbyjDN8WacqSieCTftpump",
       "name": "The Savior of Bitcoin",
       "symbol": "CLAVICULAR",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/9zxz9u8oygtdeitztmvhpzw0wwzn",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump",
      "type": "token",
      "attributes": {
       "address": "7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump",
       "name": "TwoStrangers",
       "symbol": "TWO",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102180636/large/sje2wjw2pf30losm0bzis3h7mwup.?1796870949",
       "coingecko_coin_id": "twostrangers"
      }
     },
     {
      "id": "solana_8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump",
      "type": "token",
      "attributes": {
       "address": "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump",
       "name": "Nietzschean Penguin",
       "symbol": "PENGUIN",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/71738/large/pxj105e7lnk78m1rao0mub8oosl3.?1769124404",
       "coingecko_coin_id": "nietzschean-penguin"
      }
     },
     {
      "id": "solana_5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump",
      "type": "token",
      "attributes": {
       "address": "5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump",
       "name": "AgenC",
       "symbol": "AgenC",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102172181/large/k7l6bhoes1whvey0xxraa9hyyxg3.?1772069604",
       "coingecko_coin_id": "agenc"
      }
     },
     {
      "id": "solana_9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump",
      "type": "token",
      "attributes": {
       "address": "9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump",
       "name": "DogWifJob",
       "symbol": "JOB",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102179816/large/dogwifjob.jpg?1793164905",
       "coingecko_coin_id": "dogwifjob"
      }
     },
     {
      "id": "solana_he1iusmfkpAdwvxLNGV8Y1iSbj4rUy6yMhEA3fotn9A",
      "type": "token",
      "attributes": {
       "address": "he1iusmfkpAdwvxLNGV8Y1iSbj4rUy6yMhEA3fotn9A",
       "name": "Helius Staked SOL",
       "symbol": "hSOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/37480/large/solana.png?1714472253",
       "coingecko_coin_id": "helius-staked-sol"
      }
     },
     {
      "id": "raydium-clmm",
      "type": "dex",
      "attributes": {
       "name": "Raydium (CLMM)"
      }
     },
     {
      "id": "solana_4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump",
      "type": "token",
      "attributes": {
       "address": "4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump",
       "name": "Quantum Doge",
       "symbol": "QOGE",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/2ii60ch5htphyekci52sr6cn9cuk",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX",
      "type": "token",
      "attributes": {
       "address": "DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX",
       "name": "Quantum Resistant Ledger",
       "symbol": "QRL",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/0hqrwopx98krbxc0e9pdo1vd81eq",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_GVzhPxhxLNBvV7jQJBBa5RvzGexxm6PxcE2NGohLpump",
      "type": "token",
      "attributes": {
       "address": "GVzhPxhxLNBvV7jQJBBa5RvzGexxm6PxcE2NGohLpump",
       "name": "Funny Money",
       "symbol": "FUNNY",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102180551/large/funny-200.png?1796490263",
       "coingecko_coin_id": "funny-money-2"
      }
     },
     {
      "id": "solana_58QyXQ1UDgHh64EiTsCeevVM9cLPqBDNf3qZE6EdfUhZ",
      "type": "token",
      "attributes": {
       "address": "58QyXQ1UDgHh64EiTsCeevVM9cLPqBDNf3qZE6EdfUhZ",
       "name": "AI Frontier",
       "symbol": "FRONTIER",
       "decimals": 6,
       "image_url": "missing_large.png",
       "coingecko_coin_id": "ai-frontier"
      }
     },
     {
      "id": "solana_N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr",
      "type": "token",
      "attributes": {
       "address": "N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr",
       "name": "Trump 2026 Coin",
       "symbol": "2026",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/4ltaiic6tb1lhshdr1vxmpgs3cgh",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo",
      "type": "token",
      "attributes": {
       "address": "9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo",
       "name": "Quantum Resistant Ledger",
       "symbol": "QRL",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/ke8p44z3igvz9n8se4sktv08o5qz",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
      "type": "token",
      "attributes": {
       "address": "7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
       "name": "predict",
       "symbol": "PREDICT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/9plokjfzf7t1ayw064e1143e3erm",
       "coingecko_coin_id": null
      }
     }
    ]
   }
  },
  {
   "id": "led_a1b511ff",
   "label": "/onchain/networks/solana/pools",
   "endpoint": "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc",
   "timestamp": "2026-12-12T10:07:59.723Z",
   "sha256": "ccfe081b0f5b6f26b6e2599fa54b6b779ff18ae92efd5a38f845dcec954bee69",
   "methodology": "CoinGecko onchain Solana pools: trending_pools(duration=1h), pools(sort=h24_volume_usd_desc), new_pools; include=base_token,quote_token,dex. Raw payloads hashed SHA-256 over canonical JSON.",
   "verified": true,
   "transport": "coingecko-mcp-keyless",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "payloadBytes": 37885,
   "payload": {
    "data": [
     {
      "id": "solana_Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "57.787113020959137686034967575",
       "base_token_price_native_currency": "1.0",
       "quote_token_price_usd": "0.99903862206551003995599283711559128155143175",
       "quote_token_price_native_currency": "0.0172882415416491",
       "base_token_price_quote_token": "57.842782772",
       "quote_token_price_base_token": "0.01728824154",
       "address": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
       "name": "SOL / USDC",
       "pool_created_at": "2026-05-01T00:00:06Z",
       "fdv_usd": "810008230.38583",
       "market_cap_usd": "810656269.488509",
       "price_change_percentage": {
        "m5": "0.006",
        "m15": "0.038",
        "m30": "0.002",
        "h1": "-0.207",
        "h6": "0",
        "h24": "0.608"
       },
       "transactions": {
        "m5": {
         "buys": 31,
         "sells": 48,
         "buyers": 17,
         "sellers": 31,
         "unique_traders": 41
        },
        "m15": {
         "buys": 175,
         "sells": 188,
         "buyers": 75,
         "sellers": 93,
         "unique_traders": 145
        },
        "m30": {
         "buys": 316,
         "sells": 348,
         "buyers": 128,
         "sellers": 144,
         "unique_traders": 232
        },
        "h1": {
         "buys": 755,
         "sells": 834,
         "buyers": 232,
         "sellers": 236,
         "unique_traders": 392
        },
        "h6": {
         "buys": 6151,
         "sells": 6430,
         "buyers": 1395,
         "sellers": 1308,
         "unique_traders": 2187
        },
        "h24": {
         "buys": 32754,
         "sells": 36536,
         "buyers": 4412,
         "sellers": 5578,
         "unique_traders": 8544
        }
       },
       "volume_usd": {
        "m5": "107708.375084533",
        "m15": "329789.9737181",
        "m30": "597311.666785825",
        "h1": "1414228.10500251",
        "h6": "7005532.38397765",
        "h24": "55768694.8834143"
       },
       "reserve_in_usd": "14346081.9764"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "orca",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0027159865800634632168768927434333757907837055908551359710664715",
       "base_token_price_native_currency": "0.0000468574131571129",
       "quote_token_price_usd": "57.962663743507730320784934778859182314544817685",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00004685741316",
       "quote_token_price_base_token": "21341.3403050442",
       "address": "4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
       "name": "PREDICT / SOL",
       "pool_created_at": "2026-12-11T13:32:19Z",
       "fdv_usd": "2717529.995",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.184",
        "m15": "1.303",
        "m30": "2.743",
        "h1": "8.61",
        "h6": "128.986",
        "h24": "5996.548"
       },
       "transactions": {
        "m5": {
         "buys": 201,
         "sells": 36,
         "buyers": 173,
         "sellers": 8,
         "unique_traders": 173
        },
        "m15": {
         "buys": 911,
         "sells": 154,
         "buyers": 765,
         "sellers": 8,
         "unique_traders": 765
        },
        "m30": {
         "buys": 2010,
         "sells": 367,
         "buyers": 1490,
         "sellers": 11,
         "unique_traders": 1490
        },
        "h1": {
         "buys": 4295,
         "sells": 895,
         "buyers": 2487,
         "sellers": 14,
         "unique_traders": 2488
        },
        "h6": {
         "buys": 28294,
         "sells": 7280,
         "buyers": 2931,
         "sellers": 27,
         "unique_traders": 2931
        },
        "h24": {
         "buys": 97739,
         "sells": 32866,
         "buyers": 2974,
         "sellers": 65,
         "unique_traders": 2974
        }
       },
       "volume_usd": {
        "m5": "39712.3429944719",
        "m15": "169931.489862981",
        "m30": "404791.805778215",
        "h1": "986737.216669448",
        "h6": "8048792.5523115",
        "h24": "35837526.4613505"
       },
       "reserve_in_usd": "193225.901"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_BJ998BdwvxqyEj5NdF6xhPV3P9TChCjn3YsSpHxmSnDy",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0370171199833317641802574349337643877784532283561355232324482843",
       "base_token_price_native_currency": "0.000331925165962583",
       "quote_token_price_usd": "57.442595300151278961805881003126893522459688817",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000331925166",
       "quote_token_price_base_token": "3012.727272727",
       "address": "BJ998BdwvxqyEj5NdF6xhPV3P9TChCjn3YsSpHxmSnDy",
       "name": "UOF / SOL",
       "pool_created_at": "2026-12-11T14:46:54Z",
       "fdv_usd": "37017113.2455961",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "94374.293"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 39664,
         "sells": 20454,
         "buyers": 1887,
         "sellers": 22,
         "unique_traders": 1888
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "26526084.2034785"
       },
       "reserve_in_usd": "1.8054"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_Cg9TukJvDYKt1h4CKmxH4nKK5kt8n6Yajc1yDuEWzVJA",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_9VDySCDNnQiHtxTMT6dSGtDajYm33VsZmoQ3V9gdAVGB",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000225074688071019320186973669841529413793044436253136537189049211",
       "base_token_price_native_currency": "0.00000385011109144032",
       "quote_token_price_usd": "58.138909807241829448011393568670694179007453121",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000003850111091",
       "quote_token_price_base_token": "259732.765172213",
       "address": "9VDySCDNnQiHtxTMT6dSGtDajYm33VsZmoQ3V9gdAVGB",
       "name": "CALYPSO / SOL",
       "pool_created_at": "2026-12-11T23:05:08Z",
       "fdv_usd": "223841.2615",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "29.092",
        "h24": "239.845"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 5503,
         "sells": 4822,
         "buyers": 20,
         "sellers": 20,
         "unique_traders": 20
        },
        "h24": {
         "buys": 38912,
         "sells": 31956,
         "buyers": 1977,
         "sellers": 28,
         "unique_traders": 1978
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "4001111.72189721",
        "h24": "25391806.6381528"
       },
       "reserve_in_usd": "0.00237354324902744"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_CcTAxaMxRAC9h7ubdCacE3k476oJNPKRERcrJYu85zEf",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_2vjqUgaxvXBjw6oHcUQo1DivUrHiWQDunVqz9JndVtsf",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000176460744385506298893242274895283216584404340858277944301923972",
       "base_token_price_native_currency": "0.00000312774395920544",
       "quote_token_price_usd": "56.417899510653656829386151889577174652874827727",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000003127743959",
       "quote_token_price_base_token": "319719.265081415",
       "address": "2vjqUgaxvXBjw6oHcUQo1DivUrHiWQDunVqz9JndVtsf",
       "name": "OPENSEA / SOL",
       "pool_created_at": "2026-12-11T17:06:38Z",
       "fdv_usd": "178106.197613909",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "171.155"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 31747,
         "sells": 26344,
         "buyers": 1973,
         "sellers": 30,
         "unique_traders": 1973
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "21163920.7275035"
       },
       "reserve_in_usd": "0.0116"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_41pjP97eo2zxS1HiYztf7rLgN1VrwBpionewnUpvpL2J",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8yLBE279H3gQ3vSANwvV4NXeYxGfwas3DpMLs9o6qmgB",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00239693298935888059236780813308603167671333080765724451916991344",
       "base_token_price_native_currency": "0.0000344022216071477",
       "quote_token_price_usd": "57.804784495072139233190520081167219832161069909",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00003440222161",
       "quote_token_price_base_token": "29067.8901909123",
       "address": "8yLBE279H3gQ3vSANwvV4NXeYxGfwas3DpMLs9o6qmgB",
       "name": "VYN / SOL",
       "pool_created_at": "2026-12-11T12:14:04Z",
       "fdv_usd": "1988612.5157826",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "227.112",
        "h24": "3302.355"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 1,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 2
        },
        "h1": {
         "buys": 1,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 2
        },
        "h6": {
         "buys": 1,
         "sells": 2,
         "buyers": 1,
         "sellers": 2,
         "unique_traders": 3
        },
        "h24": {
         "buys": 28870,
         "sells": 24008,
         "buyers": 1779,
         "sellers": 40,
         "unique_traders": 1782
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.106164036",
        "h1": "0.106164036",
        "h6": "0.1147160881",
        "h24": "19522133.0456081"
       },
       "reserve_in_usd": "0.4345"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_7PS3hXEvq7qNJwC6oDUB941cjfkvqiw3MmeHf7isCxGP",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_81u1NfjNzoH3y1J3XaL1Jg7sQtWr7W4g81NKoPZUTmna",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000112207286910054510737463607562763359423363458915470767867418424",
       "base_token_price_native_currency": "0.00000195018806974335",
       "quote_token_price_usd": "57.536649234461300759003803442074512106700618956",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000195018807",
       "quote_token_price_base_token": "512771.058091645",
       "address": "81u1NfjNzoH3y1J3XaL1Jg7sQtWr7W4g81NKoPZUTmna",
       "name": "GPT6.3 / SOL",
       "pool_created_at": "2026-12-12T00:14:46Z",
       "fdv_usd": "112207.2869",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "191.04"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 19899,
         "sells": 13646,
         "buyers": 1932,
         "sellers": 21,
         "unique_traders": 1932
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "17982178.675652"
       },
       "reserve_in_usd": "0.0116"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_5UCHZi5hhidihKBryMmm1EPDqBqDjYH4HQHocQLyEjjR",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_HWVLPRVk5WNrTtyDgEYamXLxrzu3pKrcKdneBWXc7iK4",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000987879211873011502831970263792048322662614814825826660078798",
       "base_token_price_native_currency": "0.00000170043428016867",
       "quote_token_price_usd": "58.09570080973810931765181078985486554610661612",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000170043428",
       "quote_token_price_base_token": "588085.062541087",
       "address": "HWVLPRVk5WNrTtyDgEYamXLxrzu3pKrcKdneBWXc7iK4",
       "name": "METH / SOL",
       "pool_created_at": "2026-12-12T02:42:13Z",
       "fdv_usd": "98787.92119",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "38.466",
        "h24": "87.75"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 14628,
         "sells": 6668,
         "buyers": 2011,
         "sellers": 11,
         "unique_traders": 2012
        },
        "h24": {
         "buys": 26875,
         "sells": 12941,
         "buyers": 2027,
         "sellers": 17,
         "unique_traders": 2027
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "8859418.82747435",
        "h24": "17130469.999107"
       },
       "reserve_in_usd": "0.0058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_HXpDYe1HEZKsGN2PDiHokF1xhx1yVkGAkTGTqmdTMotD",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "121.6189876140584294463645645781311003464857428420474522259974",
       "base_token_price_native_currency": "2.09822978723404",
       "quote_token_price_usd": "1.002072751452870760371875248565609209059482407760796337502307",
       "quote_token_price_native_currency": "0.0172744141102874",
       "base_token_price_quote_token": "121.4645992529",
       "quote_token_price_base_token": "0.008232851433",
       "address": "FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
       "name": "ANT / USDC",
       "pool_created_at": "2026-11-19T19:25:09Z",
       "fdv_usd": "5660300.87281147",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.15",
        "m15": "-0.04",
        "m30": "0.071",
        "h1": "0.026",
        "h6": "-0.243",
        "h24": "4.333"
       },
       "transactions": {
        "m5": {
         "buys": 24,
         "sells": 16,
         "buyers": 21,
         "sellers": 12,
         "unique_traders": 32
        },
        "m15": {
         "buys": 125,
         "sells": 90,
         "buyers": 73,
         "sellers": 54,
         "unique_traders": 118
        },
        "m30": {
         "buys": 353,
         "sells": 212,
         "buyers": 200,
         "sellers": 120,
         "unique_traders": 281
        },
        "h1": {
         "buys": 599,
         "sells": 486,
         "buyers": 308,
         "sellers": 248,
         "unique_traders": 477
        },
        "h6": {
         "buys": 3354,
         "sells": 3850,
         "buyers": 1236,
         "sellers": 1497,
         "unique_traders": 2192
        },
        "h24": {
         "buys": 48043,
         "sells": 43313,
         "buyers": 9550,
         "sellers": 8357,
         "unique_traders": 12381
        }
       },
       "volume_usd": {
        "m5": "2494.4110766892",
        "m15": "20497.2456439126",
        "m30": "64967.8147191526",
        "h1": "130077.766263609",
        "h6": "995943.693601661",
        "h24": "17062823.1071882"
       },
       "reserve_in_usd": "165164.0975"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "meteora",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "57.962765305446634432379889137574770595140809968",
       "base_token_price_native_currency": "1.0",
       "quote_token_price_usd": "1.0013871019293420586780990675802044767898773025907280308473608",
       "quote_token_price_native_currency": "0.0172744141102874",
       "base_token_price_quote_token": "57.889083451",
       "quote_token_price_base_token": "0.01727441411",
       "address": "8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
       "name": "SOL / USDC",
       "pool_created_at": "2026-05-01T00:00:00Z",
       "fdv_usd": "812423170.685064",
       "market_cap_usd": "813073141.836932",
       "price_change_percentage": {
        "m5": "-0.01",
        "m15": "0.254",
        "m30": "0.379",
        "h1": "0.019",
        "h6": "0.03",
        "h24": "0.779"
       },
       "transactions": {
        "m5": {
         "buys": 86,
         "sells": 202,
         "buyers": 28,
         "sellers": 32,
         "unique_traders": 49
        },
        "m15": {
         "buys": 211,
         "sells": 330,
         "buyers": 88,
         "sellers": 75,
         "unique_traders": 144
        },
        "m30": {
         "buys": 449,
         "sells": 555,
         "buyers": 164,
         "sellers": 129,
         "unique_traders": 267
        },
        "h1": {
         "buys": 765,
         "sells": 887,
         "buyers": 211,
         "sellers": 169,
         "unique_traders": 347
        },
        "h6": {
         "buys": 2484,
         "sells": 2948,
         "buyers": 627,
         "sellers": 602,
         "unique_traders": 1142
        },
        "h24": {
         "buys": 16661,
         "sells": 22367,
         "buyers": 1987,
         "sellers": 2109,
         "unique_traders": 3733
        }
       },
       "volume_usd": {
        "m5": "105655.185207376",
        "m15": "195185.013762205",
        "m30": "292555.785442297",
        "h1": "458222.624785536",
        "h6": "1534208.90665051",
        "h24": "17013559.8117241"
       },
       "reserve_in_usd": "92759.1141"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "humidifi",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8RjK2Mz3vxG36eUK4nmWg5TC4Hs4eGxLNywRkvppkUWP",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000120591420692423728698939053471775435339798291953344168575874772",
       "base_token_price_native_currency": "0.00000210172613594332",
       "quote_token_price_usd": "57.371916677112499434377811295364419054972367876",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000002101726136",
       "quote_token_price_base_token": "475799.383610543",
       "address": "8RjK2Mz3vxG36eUK4nmWg5TC4Hs4eGxLNywRkvppkUWP",
       "name": "Punch / SOL",
       "pool_created_at": "2026-12-11T09:02:12Z",
       "fdv_usd": "120579.947410988",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "76.507"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 26703,
         "sells": 12368,
         "buyers": 2001,
         "sellers": 13,
         "unique_traders": 2004
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "16266497.3768453"
       },
       "reserve_in_usd": "0.00227390795108166"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_8PFLZ99B3L5L1SfE8PQ4ReZ6tfJMWMNpiVSGznuzB6rJ",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_9vA8ASg8jrE7RfjYg3D5cvmmVGdb6f7tUYwCNMGtxP5H",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000094965666268650589976920108159851050823273433760465014898618985",
       "base_token_price_native_currency": "0.00000163691438497926",
       "quote_token_price_usd": "58.015047787520122589228888169960461376456938847",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001636914385",
       "quote_token_price_base_token": "610905.499503366",
       "address": "9vA8ASg8jrE7RfjYg3D5cvmmVGdb6f7tUYwCNMGtxP5H",
       "name": "NBR / SOL",
       "pool_created_at": "2026-12-12T05:12:01Z",
       "fdv_usd": "95490.3827768186",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "157.905",
        "h24": "157.905"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 16473,
         "sells": 14495,
         "buyers": 1991,
         "sellers": 18,
         "unique_traders": 1992
        },
        "h24": {
         "buys": 16473,
         "sells": 14495,
         "buyers": 1991,
         "sellers": 18,
         "unique_traders": 1992
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "16097280.5538993",
        "h24": "16097280.5538993"
       },
       "reserve_in_usd": "0.0058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_EXTGNgyxZqh562KRZCnbUCgjPS7feqDvsRbEkp4X9wpj",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8aSET1SmoM2GB712wej4DbDCZ1A3YCXRnEXYND1ws5o4",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00013544072059116519529940276070289605423969834730121105041780374",
       "base_token_price_native_currency": "0.00000235514827236466",
       "quote_token_price_usd": "57.787195140945205977661549710891636752470953478",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000002355148272",
       "quote_token_price_base_token": "424601.716899956",
       "address": "8aSET1SmoM2GB712wej4DbDCZ1A3YCXRnEXYND1ws5o4",
       "name": "Optimus / SOL",
       "pool_created_at": "2026-12-12T01:16:06Z",
       "fdv_usd": "136114.47823294",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0.546",
        "h24": "193.824"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 158,
         "sells": 158,
         "buyers": 10,
         "sellers": 10,
         "unique_traders": 10
        },
        "h24": {
         "buys": 16967,
         "sells": 15001,
         "buyers": 1977,
         "sellers": 18,
         "unique_traders": 1978
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "160903.921333374",
        "h24": "15571739.646945"
       },
       "reserve_in_usd": "0.0058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_5CZMsvv7t34dJkqKmomq5yExi8q7skFxZ12kjq4Xj31",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_7nYaa65eX5DmpMCEKYnooqLF44mGfurUZeQ3G8odp4Hq",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000093021614862082865866982975727091146057321247348027507794611114",
       "base_token_price_native_currency": "0.00000161107347580637",
       "quote_token_price_usd": "57.738902824108737655380807122327146588592922779",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001611073476",
       "quote_token_price_base_token": "620704.154724838",
       "address": "7nYaa65eX5DmpMCEKYnooqLF44mGfurUZeQ3G8odp4Hq",
       "name": "NBR / SOL",
       "pool_created_at": "2026-12-11T22:35:06Z",
       "fdv_usd": "93801.5963882383",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "136.386"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 23772,
         "sells": 11809,
         "buyers": 2029,
         "sellers": 19,
         "unique_traders": 2029
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "15499244.5511173"
       },
       "reserve_in_usd": "0.0232"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_7qJ5L27XwGMUmkYfDPBmWStMMe1HG3ojQsDQ8X6zFT4b",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FzbwqPLGCn6Pa49hzaQPzsUoKMHVMjvhxdnhAbbaikQy",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000102332655437706206970067572372232406535028946915786426355126855",
       "base_token_price_native_currency": "0.00000175739280641467",
       "quote_token_price_usd": "57.869344153357306338441584309890857643444708929",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001757392806",
       "quote_token_price_base_token": "569024.748678778",
       "address": "FzbwqPLGCn6Pa49hzaQPzsUoKMHVMjvhxdnhAbbaikQy",
       "name": "BEAT / SOL",
       "pool_created_at": "2026-12-12T05:40:45Z",
       "fdv_usd": "101699.1691",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "133.19",
        "h24": "133.19"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 23665,
         "sells": 15842,
         "buyers": 1809,
         "sellers": 21,
         "unique_traders": 1809
        },
        "h24": {
         "buys": 23665,
         "sells": 15842,
         "buyers": 1809,
         "sellers": 21,
         "unique_traders": 1809
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "14759290.8232211",
        "h24": "14759290.8232211"
       },
       "reserve_in_usd": "161972.0159"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_Hrk7z2xTbgqRbacP127d3qRNz4ehFjNinoaNJaGvZjEQ",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_E2h3FXSVTp2mFaHoNcsuNJzV8YxK2gkAdLGGnAQUsh5z",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00009685919658070411358420458037212357565413871400392292340255431",
       "base_token_price_native_currency": "0.00000166479277612639",
       "quote_token_price_usd": "58.16364528400229714144848346712701850815913487",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001664792776",
       "quote_token_price_base_token": "600675.359924844",
       "address": "E2h3FXSVTp2mFaHoNcsuNJzV8YxK2gkAdLGGnAQUsh5z",
       "name": "bnbxrpsola / SOL",
       "pool_created_at": "2026-12-12T03:27:00Z",
       "fdv_usd": "96830.41648",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "50.885",
        "h24": "111.435"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 14727,
         "sells": 7709,
         "buyers": 1830,
         "sellers": 13,
         "unique_traders": 1832
        },
        "h24": {
         "buys": 19831,
         "sells": 10385,
         "buyers": 1882,
         "sellers": 21,
         "unique_traders": 1882
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "10240656.3749512",
        "h24": "13765069.3911001"
       },
       "reserve_in_usd": "0.0174"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_C6jTM65DJPzKhvpLUQwJBJzQEqznDVXA22aSZ5e9fvSD",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FqJKwcqUwvNNs3ZPE5V1ad1ENm1bNesqiRugAUveLcgy",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000171883989608102490289233828477965871338998472468404163975377126",
       "base_token_price_native_currency": "0.00000300067500137695",
       "quote_token_price_usd": "57.589666904500402839007904378485729830636478526",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000003000675001",
       "quote_token_price_base_token": "333258.350051612",
       "address": "FqJKwcqUwvNNs3ZPE5V1ad1ENm1bNesqiRugAUveLcgy",
       "name": "PERPUP / SOL",
       "pool_created_at": "2026-12-11T15:59:06Z",
       "fdv_usd": "172807.848893332",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "678.13"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 21273,
         "sells": 18446,
         "buyers": 2861,
         "sellers": 37,
         "unique_traders": 2862
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "13634989.8287476"
       },
       "reserve_in_usd": "0.0289"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_BpY4q5GTmKoFqEK8paW2X5E3ZNJfoyJL8zpQZbXedJh9",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_dKgiYRPGxUXkKFWQTKAwDnQF8J5WdjuT5tZy9y8dkRo",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000197604663492467476061623637619303991422010620808163300097634488",
       "base_token_price_native_currency": "0.00000341046238924053",
       "quote_token_price_usd": "57.624880980517199475917852273773625167894882074",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000003410462389",
       "quote_token_price_base_token": "293215.372541519",
       "address": "dKgiYRPGxUXkKFWQTKAwDnQF8J5WdjuT5tZy9y8dkRo",
       "name": "qrBTC / SOL",
       "pool_created_at": "2026-12-11T15:59:28Z",
       "fdv_usd": "196527.459203491",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "762.401"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 21035,
         "sells": 18231,
         "buyers": 2833,
         "sellers": 33,
         "unique_traders": 2836
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "13552835.9125516"
       },
       "reserve_in_usd": "0.0116"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_9j6Wj6DE16BXvpKMKyXY2EXKBj49kEgH7tJTzUgcyEpn",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_21VBsmYePowqAwkcgqNZaoCPvCkR45kJXcwCHWSY48tL",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000113673356065329680910548063848149774592712361514913238123599356",
       "base_token_price_native_currency": "0.00000200431757006165",
       "quote_token_price_usd": "56.714244171313170504539404375442064649841507852",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000200431757",
       "quote_token_price_base_token": "498922.932641478",
       "address": "21VBsmYePowqAwkcgqNZaoCPvCkR45kJXcwCHWSY48tL",
       "name": "Zeroetch / SOL",
       "pool_created_at": "2026-12-11T12:24:53Z",
       "fdv_usd": "114287.33629696",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "119.795"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 19581,
         "sells": 10030,
         "buyers": 2007,
         "sellers": 21,
         "unique_traders": 2010
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "13144739.8409351"
       },
       "reserve_in_usd": "0.0058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_BFZ9CvRgqjCfRKUFGs4cnsVxhDT8SvnNqYoU2FaXuLMr",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_7Ud72kb1bobDY6CtQLY2sr52jk7MvusxHyUB1TPUvQFW",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000086416819127042911086664050333729698539704310635434569943586472",
       "base_token_price_native_currency": "0.00000150157820434479",
       "quote_token_price_usd": "57.235772696637276051222004095702812495411200666",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000001501578204",
       "quote_token_price_base_token": "665965.979731537",
       "address": "7Ud72kb1bobDY6CtQLY2sr52jk7MvusxHyUB1TPUvQFW",
       "name": "Chadmas / SOL",
       "pool_created_at": "2026-12-11T20:16:32Z",
       "fdv_usd": "85946.3241396501",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "142.498"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m15": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "m30": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h1": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h6": {
         "buys": 0,
         "sells": 0,
         "buyers": 0,
         "sellers": 0,
         "unique_traders": 0
        },
        "h24": {
         "buys": 15442,
         "sells": 9913,
         "buyers": 1198,
         "sellers": 21,
         "unique_traders": 1198
        }
       },
       "volume_usd": {
        "m5": "0.0",
        "m15": "0.0",
        "m30": "0.0",
        "h1": "0.0",
        "h6": "0.0",
        "h24": "12838900.4765172"
       },
       "reserve_in_usd": "0.0058"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_FRVr2WXxJjzTN8vLn2jM8SUvAiRjcn6XRvnMLDKQpb8f",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     }
    ],
    "included": [
     {
      "id": "solana_So11111111111111111111111111111111111111112",
      "type": "token",
      "attributes": {
       "address": "So11111111111111111111111111111111111111112",
       "name": "Wrapped SOL",
       "symbol": "SOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989",
       "coingecko_coin_id": "wrapped-solana"
      }
     },
     {
      "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
      "type": "token",
      "attributes": {
       "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
       "name": "USD Coin",
       "symbol": "USDC",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/6319/large/USDC.png?1769615602",
       "coingecko_coin_id": "usd-coin"
      }
     },
     {
      "id": "orca",
      "type": "dex",
      "attributes": {
       "name": "Orca"
      }
     },
     {
      "id": "solana_7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
      "type": "token",
      "attributes": {
       "address": "7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
       "name": "predict",
       "symbol": "PREDICT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/9plokjfzf7t1ayw064e1143e3erm",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "pumpswap",
      "type": "dex",
      "attributes": {
       "name": "PumpSwap"
      }
     },
     {
      "id": "solana_Cg9TukJvDYKt1h4CKmxH4nKK5kt8n6Yajc1yDuEWzVJA",
      "type": "token",
      "attributes": {
       "address": "Cg9TukJvDYKt1h4CKmxH4nKK5kt8n6Yajc1yDuEWzVJA",
       "name": "UOF",
       "symbol": "UOF",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/duip6y4ddu6cjlf602fow5z0ki7r",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_CcTAxaMxRAC9h7ubdCacE3k476oJNPKRERcrJYu85zEf",
      "type": "token",
      "attributes": {
       "address": "CcTAxaMxRAC9h7ubdCacE3k476oJNPKRERcrJYu85zEf",
       "name": "Claudeligula",
       "symbol": "CALYPSO",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/9mgp0mpc2fqmdspahtx72btcbs9h",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_41pjP97eo2zxS1HiYztf7rLgN1VrwBpionewnUpvpL2J",
      "type": "token",
      "attributes": {
       "address": "41pjP97eo2zxS1HiYztf7rLgN1VrwBpionewnUpvpL2J",
       "name": "OpenSea",
       "symbol": "OPENSEA",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/gwjmpyvosuvvidw55r3id048dlkg",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_7PS3hXEvq7qNJwC6oDUB941cjfkvqiw3MmeHf7isCxGP",
      "type": "token",
      "attributes": {
       "address": "7PS3hXEvq7qNJwC6oDUB941cjfkvqiw3MmeHf7isCxGP",
       "name": "VyNetwork",
       "symbol": "VYN",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/33dg2viupz6957phcr6najwcws6i",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_5UCHZi5hhidihKBryMmm1EPDqBqDjYH4HQHocQLyEjjR",
      "type": "token",
      "attributes": {
       "address": "5UCHZi5hhidihKBryMmm1EPDqBqDjYH4HQHocQLyEjjR",
       "name": "GPT-6.3 Astra",
       "symbol": "GPT6.3",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/dz5r9allulupvtykvhitdlc0227r",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_HXpDYe1HEZKsGN2PDiHokF1xhx1yVkGAkTGTqmdTMotD",
      "type": "token",
      "attributes": {
       "address": "HXpDYe1HEZKsGN2PDiHokF1xhx1yVkGAkTGTqmdTMotD",
       "name": "mETH.markets",
       "symbol": "METH",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/z93i3fx1zfq936tewn5icqv22d52",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
      "type": "token",
      "attributes": {
       "address": "ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
       "name": "Anthropic - Backpack Securities",
       "symbol": "ANT",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "meteora",
      "type": "dex",
      "attributes": {
       "name": "Meteora"
      }
     },
     {
      "id": "humidifi",
      "type": "dex",
      "attributes": {
       "name": "Humidifi"
      }
     },
     {
      "id": "solana_8PFLZ99B3L5L1SfE8PQ4ReZ6tfJMWMNpiVSGznuzB6rJ",
      "type": "token",
      "attributes": {
       "address": "8PFLZ99B3L5L1SfE8PQ4ReZ6tfJMWMNpiVSGznuzB6rJ",
       "name": "パンチ",
       "symbol": "Punch",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/iwvz3js92jhpb7iqdszvkeoaledv",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_EXTGNgyxZqh562KRZCnbUCgjPS7feqDvsRbEkp4X9wpj",
      "type": "token",
      "attributes": {
       "address": "EXTGNgyxZqh562KRZCnbUCgjPS7feqDvsRbEkp4X9wpj",
       "name": "NBR",
       "symbol": "NBR",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/2voyg5wk3h01sc1akphoqvyxdgxa",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_5CZMsvv7t34dJkqKmomq5yExi8q7skFxZ12kjq4Xj31",
      "type": "token",
      "attributes": {
       "address": "5CZMsvv7t34dJkqKmomq5yExi8q7skFxZ12kjq4Xj31",
       "name": "Optimus",
       "symbol": "Optimus",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/vdjzccd4jkmjxp1zdbnqak9wr3ja",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_7qJ5L27XwGMUmkYfDPBmWStMMe1HG3ojQsDQ8X6zFT4b",
      "type": "token",
      "attributes": {
       "address": "7qJ5L27XwGMUmkYfDPBmWStMMe1HG3ojQsDQ8X6zFT4b",
       "name": "NBR",
       "symbol": "NBR",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/3gi4nlyxcimyqa2576i1kdaf8imt",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_Hrk7z2xTbgqRbacP127d3qRNz4ehFjNinoaNJaGvZjEQ",
      "type": "token",
      "attributes": {
       "address": "Hrk7z2xTbgqRbacP127d3qRNz4ehFjNinoaNJaGvZjEQ",
       "name": "Heartbeat",
       "symbol": "BEAT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/pk103bmaeb8cn9gk2ef596n13rtg",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_C6jTM65DJPzKhvpLUQwJBJzQEqznDVXA22aSZ5e9fvSD",
      "type": "token",
      "attributes": {
       "address": "C6jTM65DJPzKhvpLUQwJBJzQEqznDVXA22aSZ5e9fvSD",
       "name": "bnbxrpsolanatronhyperliquidzcash",
       "symbol": "bnbxrpsola",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/6104cmq53vcj6w7yzuadlv4c3np1",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_BpY4q5GTmKoFqEK8paW2X5E3ZNJfoyJL8zpQZbXedJh9",
      "type": "token",
      "attributes": {
       "address": "BpY4q5GTmKoFqEK8paW2X5E3ZNJfoyJL8zpQZbXedJh9",
       "name": "PerpUp",
       "symbol": "PERPUP",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/fro98mel9q6i9vgh5615u8do9ot4",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_9j6Wj6DE16BXvpKMKyXY2EXKBj49kEgH7tJTzUgcyEpn",
      "type": "token",
      "attributes": {
       "address": "9j6Wj6DE16BXvpKMKyXY2EXKBj49kEgH7tJTzUgcyEpn",
       "name": "Quantum-Resistant Bitcoin",
       "symbol": "qrBTC",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_BFZ9CvRgqjCfRKUFGs4cnsVxhDT8SvnNqYoU2FaXuLMr",
      "type": "token",
      "attributes": {
       "address": "BFZ9CvRgqjCfRKUFGs4cnsVxhDT8SvnNqYoU2FaXuLMr",
       "name": "LayerZero",
       "symbol": "Zeroetch",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/n4xr0idxwc09e4b0irjg3xvlywyj",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_FRVr2WXxJjzTN8vLn2jM8SUvAiRjcn6XRvnMLDKQpb8f",
      "type": "token",
      "attributes": {
       "address": "FRVr2WXxJjzTN8vLn2jM8SUvAiRjcn6XRvnMLDKQpb8f",
       "name": "Chadmas",
       "symbol": "Chadmas",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/sz8158nbivxzz4cod6kalnewdsie",
       "coingecko_coin_id": null
      }
     }
    ]
   }
  },
  {
   "id": "led_74fc6b56",
   "label": "/onchain/networks/solana/new_pools",
   "endpoint": "GET /onchain/networks/solana/new_pools",
   "timestamp": "2026-12-12T10:07:59.732Z",
   "sha256": "31a11e78ebaa6d80a00f017fee74f56c08007fb4a303635df9e8a817eb4d5018",
   "methodology": "CoinGecko onchain Solana pools: trending_pools(duration=1h), pools(sort=h24_volume_usd_desc), new_pools; include=base_token,quote_token,dex. Raw payloads hashed SHA-256 over canonical JSON.",
   "verified": true,
   "transport": "coingecko-mcp-keyless",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "payloadBytes": 39009,
   "payload": {
    "data": [
     {
      "id": "solana_F4hK4wU6722E8aZoXEw1bUgVZjpyUuepWvNvB9NtdSGg",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000162203613002392429526996694231558264784037269280051875098343536",
       "base_token_price_native_currency": "0.0000000279681980820266",
       "quote_token_price_usd": "57.995732340951333257760885799216253314734999528",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000002796819808",
       "quote_token_price_base_token": "35754895.509076",
       "address": "F4hK4wU6722E8aZoXEw1bUgVZjpyUuepWvNvB9NtdSGg",
       "name": "BLACKRAIN / SOL",
       "pool_created_at": "2026-12-12T10:07:48Z",
       "fdv_usd": "1622.03613",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "0"
       },
       "transactions": {
        "m5": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m15": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m30": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h1": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h6": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h24": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        }
       },
       "volume_usd": {
        "m5": "0.5727972863",
        "m15": "0.5727972863",
        "m30": "0.5727972863",
        "h1": "0.5727972863",
        "h6": "0.5727972863",
        "h24": "0.5727972863"
       },
       "reserve_in_usd": "1286.43685472197"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_4f4Zu2McZ34DzoAz8HamuyYGMYPLS7cutxdozRKdpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_24J46bHX5QRQeTvxoe2Bdsgas9PuipSdrzg2B6fBrUgW",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000111553380984590867360312061935542797371871081020101940140603488",
       "base_token_price_native_currency": "0.000000189009319461346",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000001890093195",
       "quote_token_price_base_token": "5290744.40799999",
       "address": "24J46bHX5QRQeTvxoe2Bdsgas9PuipSdrzg2B6fBrUgW",
       "name": "Wow / SOL",
       "pool_created_at": "2026-12-12T10:07:43Z",
       "fdv_usd": "10953.28962",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.01",
        "m15": "0.01",
        "m30": "0.01",
        "h1": "0.01",
        "h6": "0.01",
        "h24": "0.01"
       },
       "transactions": {
        "m5": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        },
        "m15": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        },
        "m30": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        },
        "h1": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        },
        "h6": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        },
        "h24": {
         "buys": 3,
         "sells": 0,
         "buyers": 3,
         "sellers": 0,
         "unique_traders": 3
        }
       },
       "volume_usd": {
        "m5": "0.3269656364",
        "m15": "0.3269656364",
        "m30": "0.3269656364",
        "h1": "0.3269656364",
        "h6": "0.3269656364",
        "h24": "0.3269656364"
       },
       "reserve_in_usd": "21922.3473500323"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_FMHfKSA47A9UosMya5PCfUjxcoJFgH4MeYCxq5G6h7Ld",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "meteora-damm-v2",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_8HGTFUmkNuP1rpTDEasf7HrXDkKmMakuK98LFwgErQ9K",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000160896730734054022530441268262408009117659261442660236604427336",
       "base_token_price_native_currency": "0.0000000277428290191433",
       "quote_token_price_usd": "57.995790776431291979984127050975571074031166187",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000002774282902",
       "quote_token_price_base_token": "36045350.6493506",
       "address": "8HGTFUmkNuP1rpTDEasf7HrXDkKmMakuK98LFwgErQ9K",
       "name": "CAD / SOL",
       "pool_created_at": "2026-12-12T10:07:42Z",
       "fdv_usd": "1608.967307",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "0"
       },
       "transactions": {
        "m5": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "m15": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "m30": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "h1": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "h6": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        },
        "h24": {
         "buys": 0,
         "sells": 1,
         "buyers": 0,
         "sellers": 1,
         "unique_traders": 1
        }
       },
       "volume_usd": {
        "m5": "0.00000446567589",
        "m15": "0.00000446567589",
        "m30": "0.00000446567589",
        "h1": "0.00000446567589",
        "h6": "0.00000446567589",
        "h24": "0.00000446567589"
       },
       "reserve_in_usd": "1276.07197150978"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_5soDQ7R1J26GcgM8A8uPV3DhncF5uTywQycgcfEUpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_J2qRgFrbFqbRWgQZKtntE2JwebtYPGsL88cbiwwW5BR4",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000100283237859860073869624950226657912209312031991894985668822648",
       "base_token_price_native_currency": "0.0000000106228362755991",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000001062283628",
       "quote_token_price_base_token": "94136817.5180317",
       "address": "J2qRgFrbFqbRWgQZKtntE2JwebtYPGsL88cbiwwW5BR4",
       "name": "TITTY / SOL",
       "pool_created_at": "2026-12-12T10:07:41Z",
       "fdv_usd": "1408.465528",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-56.736",
        "m15": "-56.736",
        "m30": "-56.736",
        "h1": "-56.736",
        "h6": "-56.736",
        "h24": "-56.736"
       },
       "transactions": {
        "m5": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        },
        "m15": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        },
        "m30": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        },
        "h1": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        },
        "h6": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        },
        "h24": {
         "buys": 26,
         "sells": 15,
         "buyers": 8,
         "sellers": 4,
         "unique_traders": 8
        }
       },
       "volume_usd": {
        "m5": "119.0078554001",
        "m15": "119.0078554001",
        "m30": "119.0078554001",
        "h1": "119.0078554001",
        "h6": "119.0078554001",
        "h24": "119.0078554001"
       },
       "reserve_in_usd": "493.4135"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_2FxRkkTq3ULb3hGxHrHaAHQZ3auHNdtuj2pZHHKgsZ1e",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_45usUS1Ek1xLmW43TPEviZjLYDWoNTYDssepoKVMnNe8",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000010740125498694293471396415896105747194786383747822590418222513",
       "base_token_price_native_currency": "0.00000000864650312327054",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000000008646503123",
       "quote_token_price_base_token": "115653690.948041",
       "address": "45usUS1Ek1xLmW43TPEviZjLYDWoNTYDssepoKVMnNe8",
       "name": "JewNeegy / SOL",
       "pool_created_at": "2026-12-12T10:07:38Z",
       "fdv_usd": "1655.6629196",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-49.226",
        "m15": "-49.226",
        "m30": "-49.226",
        "h1": "-49.226",
        "h6": "-49.226",
        "h24": "-49.226"
       },
       "transactions": {
        "m5": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        },
        "m15": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        },
        "m30": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        },
        "h1": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        },
        "h6": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        },
        "h24": {
         "buys": 16,
         "sells": 13,
         "buyers": 3,
         "sellers": 2,
         "unique_traders": 3
        }
       },
       "volume_usd": {
        "m5": "821.8805249751",
        "m15": "821.8805249751",
        "m30": "821.8805249751",
        "h1": "821.8805249751",
        "h6": "821.8805249751",
        "h24": "821.8805249751"
       },
       "reserve_in_usd": "1138.4651"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_2eVj3T1J2YYWgebF3UP2PsHL4kDqWToGXiSf7Rczpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_2H7WoCFEjtUkHo4DPGiSEv5Uii6aqUwv9xtVDnWvFSCr",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000016199186159311152430501146178718234154752017031642316259043047",
       "base_token_price_native_currency": "0.0000000279590866766647",
       "quote_token_price_usd": "57.938896025639376964241724360241471190070901201",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000002795908668",
       "quote_token_price_base_token": "35766547.44",
       "address": "2H7WoCFEjtUkHo4DPGiSEv5Uii6aqUwv9xtVDnWvFSCr",
       "name": "CAMEXBT / SOL",
       "pool_created_at": "2026-12-12T10:07:37Z",
       "fdv_usd": "1619.918616",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "0"
       },
       "transactions": {
        "m5": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m15": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m30": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h1": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h6": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h24": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        }
       },
       "volume_usd": {
        "m5": "0.005793889603",
        "m15": "0.005793889603",
        "m30": "0.005793889603",
        "h1": "0.005793889603",
        "h6": "0.005793889603",
        "h24": "0.005793889603"
       },
       "reserve_in_usd": "1284.75745429497"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_2Qetev83sPXuovNnRxqMbyW9sV3TGcts432smZ2Cpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_6hfnR7zpzVPtns2zSSfPBDh4wAaJNpntUfQbCjKWvdjF",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000129176648677030747712312774847998454336631413411008458722173454",
       "base_token_price_native_currency": "0.0000000222734768647433",
       "quote_token_price_usd": "57.995727142853379577646999978274367814588443029",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000002227347686",
       "quote_token_price_base_token": "44896448.1868972",
       "address": "6hfnR7zpzVPtns2zSSfPBDh4wAaJNpntUfQbCjKWvdjF",
       "name": "Pizza / SOL",
       "pool_created_at": "2026-12-12T10:07:33Z",
       "fdv_usd": "2583.532974",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-21.306",
        "m15": "-21.306",
        "m30": "-21.306",
        "h1": "-21.306",
        "h6": "-21.306",
        "h24": "-21.306"
       },
       "transactions": {
        "m5": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        },
        "m15": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        },
        "m30": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        },
        "h1": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        },
        "h6": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        },
        "h24": {
         "buys": 19,
         "sells": 16,
         "buyers": 8,
         "sellers": 8,
         "unique_traders": 8
        }
       },
       "volume_usd": {
        "m5": "1005.3723696295",
        "m15": "1005.3723696295",
        "m30": "1005.3723696295",
        "h1": "1005.3723696295",
        "h6": "1005.3723696295",
        "h24": "1005.3723696295"
       },
       "reserve_in_usd": "978.6432"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_CJKuMgezoNkY9wDzE7W3faquT3czxfrHWKKiS4RTpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_2RNpbFXsupHxqv9WRz3cZyQ2CWKPVAaXSB3fuR2oJe4v",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000018062803720830937155386936359993297531516265229731947540866502",
       "base_token_price_native_currency": "0.0000000311756089140057",
       "quote_token_price_usd": "57.938896304014699029523329871756065733175628785",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000003117560891",
       "quote_token_price_base_token": "32076358.2439844",
       "address": "2RNpbFXsupHxqv9WRz3cZyQ2CWKPVAaXSB3fuR2oJe4v",
       "name": "PO / SOL",
       "pool_created_at": "2026-12-12T10:07:30Z",
       "fdv_usd": "1806.280372",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "7.561",
        "m15": "7.561",
        "m30": "7.561",
        "h1": "7.561",
        "h6": "7.561",
        "h24": "7.561"
       },
       "transactions": {
        "m5": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        },
        "m15": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        },
        "m30": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        },
        "h1": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        },
        "h6": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        },
        "h24": {
         "buys": 5,
         "sells": 2,
         "buyers": 5,
         "sellers": 2,
         "unique_traders": 5
        }
       },
       "volume_usd": {
        "m5": "316.7999273125",
        "m15": "316.7999273125",
        "m30": "316.7999273125",
        "h1": "316.7999273125",
        "h6": "316.7999273125",
        "h24": "316.7999273125"
       },
       "reserve_in_usd": "1429.1598"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_8cpDTZhpeDfBi1qyM5p4e5EJocwGnTKpL2Pvv9Wcpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FDF8vPpqdkUUf4mAaQfUJxVK3sd8mfXjvU686hNfg5Cc",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000000226492697719063346324845714293693944412449030208821220102033305",
       "base_token_price_native_currency": "0.00000000390834463038969",
       "quote_token_price_usd": "57.951055789182206572616971632167376146142948053",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000000390834463",
       "quote_token_price_base_token": "255862799.872972",
       "address": "FDF8vPpqdkUUf4mAaQfUJxVK3sd8mfXjvU686hNfg5Cc",
       "name": "WHITEWHALE / SOL",
       "pool_created_at": "2026-12-12T10:07:29Z",
       "fdv_usd": "460.3090348",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-85.977",
        "m15": "-85.977",
        "m30": "-85.977",
        "h1": "-85.977",
        "h6": "-85.977",
        "h24": "-85.977"
       },
       "transactions": {
        "m5": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        },
        "m15": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        },
        "m30": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        },
        "h1": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        },
        "h6": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        },
        "h24": {
         "buys": 7,
         "sells": 11,
         "buyers": 5,
         "sellers": 5,
         "unique_traders": 5
        }
       },
       "volume_usd": {
        "m5": "84.7052777114",
        "m15": "84.7052777114",
        "m30": "84.7052777114",
        "h1": "84.7052777114",
        "h6": "84.7052777114",
        "h24": "84.7052777114"
       },
       "reserve_in_usd": "188.5209"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_Fijt3VoxnvVFXNfxMkiyYRPtjV7yAetVjtWtSBLpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_2QVTfyK2Y5ezbSHamJLCnANZ1y5vsP7Rhnz5eJaJGBgv",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000000488618074654987098226463435601492896309851650835247010752255304",
       "base_token_price_native_currency": "0.00000000115074208808169",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000000001150742088",
       "quote_token_price_base_token": "869004454.044972",
       "address": "2QVTfyK2Y5ezbSHamJLCnANZ1y5vsP7Rhnz5eJaJGBgv",
       "name": "Real Niga / SOL",
       "pool_created_at": "2026-12-12T10:07:29Z",
       "fdv_usd": "148.31798412",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-95.437",
        "m15": "-95.437",
        "m30": "-95.437",
        "h1": "-95.437",
        "h6": "-95.437",
        "h24": "-95.437"
       },
       "transactions": {
        "m5": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        },
        "m15": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        },
        "m30": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        },
        "h1": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        },
        "h6": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        },
        "h24": {
         "buys": 25,
         "sells": 24,
         "buyers": 15,
         "sellers": 9,
         "unique_traders": 15
        }
       },
       "volume_usd": {
        "m5": "744.4121585901",
        "m15": "744.4121585901",
        "m30": "744.4121585901",
        "h1": "744.4121585901",
        "h6": "744.4121585901",
        "h24": "744.4121585901"
       },
       "reserve_in_usd": "298.384"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_EkgTNhvgGCkVRSy8EZabqZiD9fFXQdeisorWEt6Cpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_9uP76Ae8LrosSiUyTKuCr49T8c7tRaw5Vgy5KWmUYM97",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000000519800177613884521457771104037656498388878008313372941795874956",
       "base_token_price_native_currency": "0.00000000500836521121056",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000000005008365211",
       "quote_token_price_base_token": "199665950.430618",
       "address": "9uP76Ae8LrosSiUyTKuCr49T8c7tRaw5Vgy5KWmUYM97",
       "name": "MCH / SOL",
       "pool_created_at": "2026-12-12T10:07:27Z",
       "fdv_usd": "437.6342426",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-86.588",
        "m15": "-86.588",
        "m30": "-86.588",
        "h1": "-86.588",
        "h6": "-86.588",
        "h24": "-86.588"
       },
       "transactions": {
        "m5": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        },
        "m15": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        },
        "m30": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        },
        "h1": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        },
        "h6": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        },
        "h24": {
         "buys": 32,
         "sells": 31,
         "buyers": 11,
         "sellers": 10,
         "unique_traders": 11
        }
       },
       "volume_usd": {
        "m5": "180.6548596439",
        "m15": "180.6548596439",
        "m30": "180.6548596439",
        "h1": "180.6548596439",
        "h6": "180.6548596439",
        "h24": "180.6548596439"
       },
       "reserve_in_usd": "235.0509"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_CJiGTwdY4bCiFuWsgrd4JX4DrFA2S1gmcz6jvDuEpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_HeD78BQYuj2qMDFFbZKfBPrcCgHzgtTYGoBXuJyUo8V8",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000227033526613596828350652680937272977570619657998907692808548646",
       "base_token_price_native_currency": "0.0000000391850082942102",
       "quote_token_price_usd": "57.938874201321075079843572641510893699371500126",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000003918500829",
       "quote_token_price_base_token": "25519963.9742773",
       "address": "HeD78BQYuj2qMDFFbZKfBPrcCgHzgtTYGoBXuJyUo8V8",
       "name": "THROBBING / SOL",
       "pool_created_at": "2026-12-12T10:07:27Z",
       "fdv_usd": "2287.802486",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "0"
       },
       "transactions": {
        "m5": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        },
        "m15": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        },
        "m30": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        },
        "h1": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        },
        "h6": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        },
        "h24": {
         "buys": 2,
         "sells": 2,
         "buyers": 2,
         "sellers": 2,
         "unique_traders": 3
        }
       },
       "volume_usd": {
        "m5": "74.8987024647",
        "m15": "74.8987024647",
        "m30": "74.8987024647",
        "h1": "74.8987024647",
        "h6": "74.8987024647",
        "h24": "74.8987024647"
       },
       "reserve_in_usd": "1741.87241506825"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_FqKcGkt96dQhAhpF5jenjHUSJ7XA8MNQeST83GSgpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_FMky65PXNLeAHq56KxWboVawepsTSm4chPqopV8cAmn1",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000023994848150981298107076685044770565834423506787606172790787526",
       "base_token_price_native_currency": "0.00000000413978151777944",
       "quote_token_price_usd": "57.961629250067275702547217961728423756343771468",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.000000004139781518",
       "quote_token_price_base_token": "241558641.610728",
       "address": "FMky65PXNLeAHq56KxWboVawepsTSm4chPqopV8cAmn1",
       "name": "ELIZABETH / SOL",
       "pool_created_at": "2026-12-12T10:07:22Z",
       "fdv_usd": "479.896963",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-85.25",
        "m15": "-85.25",
        "m30": "-85.25",
        "h1": "-85.25",
        "h6": "-85.25",
        "h24": "-85.25"
       },
       "transactions": {
        "m5": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        },
        "m15": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        },
        "m30": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        },
        "h1": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        },
        "h6": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        },
        "h24": {
         "buys": 13,
         "sells": 14,
         "buyers": 4,
         "sellers": 4,
         "unique_traders": 4
        }
       },
       "volume_usd": {
        "m5": "532.7217930369",
        "m15": "532.7217930369",
        "m30": "532.7217930369",
        "h1": "532.7217930369",
        "h6": "532.7217930369",
        "h24": "532.7217930369"
       },
       "reserve_in_usd": "551.0696"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_B24PgEmhJ5Bn6PTAnvZF4iw43nMtPqesYMddi3e2pump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_HhEhzJvGCCNHj1xfPUqLv6iBp3f6KdxttQmZEWZ4zrso",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000023199006620433793476455229809682785459476161010133930184032475",
       "base_token_price_native_currency": "0.0000000066163851712381",
       "quote_token_price_usd": "1.0020857914502917449111001706239299016217187216019134981822342",
       "quote_token_price_native_currency": "0.0172882597838581",
       "base_token_price_quote_token": "0.0000003827097264",
       "quote_token_price_base_token": "2612946.39541413",
       "address": "HhEhzJvGCCNHj1xfPUqLv6iBp3f6KdxttQmZEWZ4zrso",
       "name": "FOMO / USDC",
       "pool_created_at": "2026-12-12T10:07:20Z",
       "fdv_usd": "5838.644486",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-94.218",
        "m15": "-94.218",
        "m30": "-94.218",
        "h1": "-94.218",
        "h6": "-94.218",
        "h24": "-94.218"
       },
       "transactions": {
        "m5": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        },
        "m15": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        },
        "m30": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        },
        "h1": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        },
        "h6": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        },
        "h24": {
         "buys": 4,
         "sells": 1,
         "buyers": 1,
         "sellers": 1,
         "unique_traders": 1
        }
       },
       "volume_usd": {
        "m5": "4.029263792",
        "m15": "4.029263792",
        "m30": "4.029263792",
        "h1": "4.029263792",
        "h6": "4.029263792",
        "h24": "4.029263792"
       },
       "reserve_in_usd": "3184.2756"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_DYgsqFRezhb7cXiaDTjMwkq9Qv5eUeGYzEvj6xj6pump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_6ik6JAcU6mkL22k8MXQr4iFrksY2YXtoYGHkTVWDZUU1",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000163263526993484637198888417975828993982603457274954789922662678",
       "base_token_price_native_currency": "0.0000000281643597006038",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000000281643597",
       "quote_token_price_base_token": "35505866.6566654",
       "address": "6ik6JAcU6mkL22k8MXQr4iFrksY2YXtoYGHkTVWDZUU1",
       "name": "TaripsCoin / SOL",
       "pool_created_at": "2026-12-12T10:07:20Z",
       "fdv_usd": "1647.273489",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0.3",
        "m15": "0.3",
        "m30": "0.3",
        "h1": "0.3",
        "h6": "0.3",
        "h24": "0.3"
       },
       "transactions": {
        "m5": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        },
        "m15": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        },
        "m30": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        },
        "h1": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        },
        "h6": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        },
        "h24": {
         "buys": 3,
         "sells": 1,
         "buyers": 3,
         "sellers": 1,
         "unique_traders": 3
        }
       },
       "volume_usd": {
        "m5": "15.6917377038",
        "m15": "15.6917377038",
        "m30": "15.6917377038",
        "h1": "15.6917377038",
        "h6": "15.6917377038",
        "h24": "15.6917377038"
       },
       "reserve_in_usd": "1294.6749305647"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_FRn7WGWvPj5egkpz8QFjoPjxLMnKDEUNivBokJvupump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_DbB7Q6uCqtxBRkafskNEvNXhCdDBKQK8bsLCp9q7ax6j",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.00000345220965869969042098143724453618902624270934660467268711412934",
       "base_token_price_native_currency": "0.0000000595838908065685",
       "quote_token_price_usd": "64.31821595506403930197587685499344940064985779372531328846434",
       "quote_token_price_native_currency": "1.11010845671272",
       "base_token_price_quote_token": "0.00000005367393649",
       "quote_token_price_base_token": "18631016.5664835",
       "address": "DbB7Q6uCqtxBRkafskNEvNXhCdDBKQK8bsLCp9q7ax6j",
       "name": "Ghosti / PSOL",
       "pool_created_at": "2026-12-12T10:07:05Z",
       "fdv_usd": "3452.209659",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "-2.108",
        "m15": "-2.108",
        "m30": "-2.108",
        "h1": "-2.108",
        "h6": "-2.108",
        "h24": "-2.108"
       },
       "transactions": {
        "m5": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        },
        "m15": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        },
        "m30": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        },
        "h1": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        },
        "h6": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        },
        "h24": {
         "buys": 9,
         "sells": 7,
         "buyers": 9,
         "sellers": 4,
         "unique_traders": 9
        }
       },
       "volume_usd": {
        "m5": "830.6001356555",
        "m15": "830.6001356555",
        "m30": "830.6001356555",
        "h1": "830.6001356555",
        "h6": "830.6001356555",
        "h24": "830.6001356555"
       },
       "reserve_in_usd": "2727.2768"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_3x59QMBoRxhW5x1NNBF3zUEa4rYyD5nJ3M8nTY7Qpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_EPApTUBQsSZvX4gpZEpsFBfiDq5urpXKqibcKcrepjsb",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000065780659025087878519970105642183022950493494805334558693043478",
       "base_token_price_native_currency": "0.000000927680144945853",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000009276801449",
       "quote_token_price_base_token": "1077957.74809686",
       "address": "EPApTUBQsSZvX4gpZEpsFBfiDq5urpXKqibcKcrepjsb",
       "name": "我羊你啊 / SOL",
       "pool_created_at": "2026-12-12T10:07:04Z",
       "fdv_usd": "57752.58089",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "103.776",
        "m15": "103.776",
        "m30": "103.776",
        "h1": "103.776",
        "h6": "103.776",
        "h24": "103.776"
       },
       "transactions": {
        "m5": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        },
        "m15": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        },
        "m30": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        },
        "h1": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        },
        "h6": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        },
        "h24": {
         "buys": 175,
         "sells": 216,
         "buyers": 138,
         "sellers": 99,
         "unique_traders": 143
        }
       },
       "volume_usd": {
        "m5": "26018.4256248033",
        "m15": "26018.4256248033",
        "m30": "26018.4256248033",
        "h1": "26018.4256248033",
        "h6": "26018.4256248033",
        "h24": "26018.4256248033"
       },
       "reserve_in_usd": "13678.2169"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_BirfQevELX2vrtR6aT8VtUYh6hBke9xUHsGjZ5RPM9xc",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pumpswap",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_Fi2VsFoqrVvdPVWPadTQpBcfhK2BYLXc9rpHJaqJLsXS",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.000061741265524691799351630906209014940137442921144134286321742532",
       "base_token_price_native_currency": "0.000000742855297443275",
       "quote_token_price_usd": "57.963405849251342633051018789456760181972758668",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000007428552974",
       "quote_token_price_base_token": "1346157.19029231",
       "address": "Fi2VsFoqrVvdPVWPadTQpBcfhK2BYLXc9rpHJaqJLsXS",
       "name": "我羊你啊 / SOL",
       "pool_created_at": "2026-12-12T10:07:04Z",
       "fdv_usd": "54979.20557",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "3205.274",
        "m15": "3205.274",
        "m30": "3205.274",
        "h1": "3205.274",
        "h6": "3205.274",
        "h24": "3205.274"
       },
       "transactions": {
        "m5": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        },
        "m15": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        },
        "m30": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        },
        "h1": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        },
        "h6": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        },
        "h24": {
         "buys": 8,
         "sells": 0,
         "buyers": 7,
         "sellers": 0,
         "unique_traders": 7
        }
       },
       "volume_usd": {
        "m5": "0.1178683157",
        "m15": "0.1178683157",
        "m30": "0.1178683157",
        "h1": "0.1178683157",
        "h6": "0.1178683157",
        "h24": "0.1178683157"
       },
       "reserve_in_usd": "0.2145"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_BirfQevELX2vrtR6aT8VtUYh6hBke9xUHsGjZ5RPM9xc",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "meteora-damm-v2",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_4XEzyCKDUCVYzvBTADuKWxnbYnE7zWiJueigK16Gdmmw",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000000000261542437314973698878313300539929257569924054929354037594550065",
       "base_token_price_native_currency": "0.000000000000451125663568719",
       "quote_token_price_usd": "57.975517341662783277653801846561258589979298849",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.0000000000004511256636",
       "quote_token_price_base_token": "2216677260365.33",
       "address": "4XEzyCKDUCVYzvBTADuKWxnbYnE7zWiJueigK16Gdmmw",
       "name": "我羊你啊 / SOL",
       "pool_created_at": "2026-12-12T10:07:04Z",
       "fdv_usd": "0.02615424373",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "0",
        "m15": "0",
        "m30": "0",
        "h1": "0",
        "h6": "0",
        "h24": "0"
       },
       "transactions": {
        "m5": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m15": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "m30": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h1": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h6": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        },
        "h24": {
         "buys": 1,
         "sells": 0,
         "buyers": 1,
         "sellers": 0,
         "unique_traders": 1
        }
       },
       "volume_usd": {
        "m5": "0.005204752069",
        "m15": "0.005204752069",
        "m30": "0.005204752069",
        "h1": "0.005204752069",
        "h6": "0.005204752069",
        "h24": "0.005204752069"
       },
       "reserve_in_usd": "0.0"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_BirfQevELX2vrtR6aT8VtUYh6hBke9xUHsGjZ5RPM9xc",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "meteora-dbc",
         "type": "dex"
        }
       }
      }
     },
     {
      "id": "solana_Cgzs2i1dXN3mN7Ad1aFEQ3dGZTHcHYCoFFaaXPGPTcCb",
      "type": "pool",
      "attributes": {
       "base_token_price_usd": "0.0000035985690803426785930069564924152203809308274196000133016103706",
       "base_token_price_native_currency": "0.0000000531472990713722",
       "quote_token_price_usd": "57.963369591769477025355894514005522711854692782",
       "quote_token_price_native_currency": "1.0",
       "base_token_price_quote_token": "0.00000005314729907",
       "quote_token_price_base_token": "18815631.6025973",
       "address": "Cgzs2i1dXN3mN7Ad1aFEQ3dGZTHcHYCoFFaaXPGPTcCb",
       "name": "LEVEL / SOL",
       "pool_created_at": "2026-12-12T10:07:02Z",
       "fdv_usd": "3082.99212",
       "market_cap_usd": null,
       "price_change_percentage": {
        "m5": "49.42",
        "m15": "49.42",
        "m30": "49.42",
        "h1": "49.42",
        "h6": "49.42",
        "h24": "49.42"
       },
       "transactions": {
        "m5": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        },
        "m15": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        },
        "m30": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        },
        "h1": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        },
        "h6": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        },
        "h24": {
         "buys": 80,
         "sells": 47,
         "buyers": 67,
         "sellers": 32,
         "unique_traders": 67
        }
       },
       "volume_usd": {
        "m5": "2861.9978048056",
        "m15": "2861.9978048056",
        "m30": "2861.9978048056",
        "h1": "2861.9978048056",
        "h6": "2861.9978048056",
        "h24": "2861.9978048056"
       },
       "reserve_in_usd": "2158.5084"
      },
      "relationships": {
       "base_token": {
        "data": {
         "id": "solana_EnYy5XA5kSGe7y51mZRCoAXv6PFuHWJgabDXqhLpump",
         "type": "token"
        }
       },
       "quote_token": {
        "data": {
         "id": "solana_So11111111111111111111111111111111111111112",
         "type": "token"
        }
       },
       "dex": {
        "data": {
         "id": "pump-fun",
         "type": "dex"
        }
       }
      }
     }
    ],
    "included": [
     {
      "id": "solana_4f4Zu2McZ34DzoAz8HamuyYGMYPLS7cutxdozRKdpump",
      "type": "token",
      "attributes": {
       "address": "4f4Zu2McZ34DzoAz8HamuyYGMYPLS7cutxdozRKdpump",
       "name": "READ READ READ",
       "symbol": "BLACKRAIN",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/q796lgwradyrj67vq53mih60l2yl",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_So11111111111111111111111111111111111111112",
      "type": "token",
      "attributes": {
       "address": "So11111111111111111111111111111111111111112",
       "name": "Wrapped SOL",
       "symbol": "SOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989",
       "coingecko_coin_id": "wrapped-solana"
      }
     },
     {
      "id": "pump-fun",
      "type": "dex",
      "attributes": {
       "name": "Pump.fun"
      }
     },
     {
      "id": "solana_FMHfKSA47A9UosMya5PCfUjxcoJFgH4MeYCxq5G6h7Ld",
      "type": "token",
      "attributes": {
       "address": "FMHfKSA47A9UosMya5PCfUjxcoJFgH4MeYCxq5G6h7Ld",
       "name": "Wow",
       "symbol": "Wow",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "meteora-damm-v2",
      "type": "dex",
      "attributes": {
       "name": "Meteora DAMM V2"
      }
     },
     {
      "id": "solana_5soDQ7R1J26GcgM8A8uPV3DhncF5uTywQycgcfEUpump",
      "type": "token",
      "attributes": {
       "address": "5soDQ7R1J26GcgM8A8uPV3DhncF5uTywQycgcfEUpump",
       "name": "1 800 000$",
       "symbol": "CAD",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/h6ol8kj9wz6vv3nti4frw7yaryvb",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_2FxRkkTq3ULb3hGxHrHaAHQZ3auHNdtuj2pZHHKgsZ1e",
      "type": "token",
      "attributes": {
       "address": "2FxRkkTq3ULb3hGxHrHaAHQZ3auHNdtuj2pZHHKgsZ1e",
       "name": "Titty World",
       "symbol": "TITTY",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/y9flsvgvuv1hpd23e8duluyv4tb2",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_2eVj3T1J2YYWgebF3UP2PsHL4kDqWToGXiSf7Rczpump",
      "type": "token",
      "attributes": {
       "address": "2eVj3T1J2YYWgebF3UP2PsHL4kDqWToGXiSf7Rczpump",
       "name": "Jewish Neggy",
       "symbol": "JewNeegy",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_2Qetev83sPXuovNnRxqMbyW9sV3TGcts432smZ2Cpump",
      "type": "token",
      "attributes": {
       "address": "2Qetev83sPXuovNnRxqMbyW9sV3TGcts432smZ2Cpump",
       "name": "The Leader",
       "symbol": "CAMEXBT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/i6j1gpe9ian5ykm08160d5f1gzr6",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_CJKuMgezoNkY9wDzE7W3faquT3czxfrHWKKiS4RTpump",
      "type": "token",
      "attributes": {
       "address": "CJKuMgezoNkY9wDzE7W3faquT3czxfrHWKKiS4RTpump",
       "name": "The AI Pizza",
       "symbol": "Pizza",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/7qtj9xuput4900qwk4xae6xbdopo",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_8cpDTZhpeDfBi1qyM5p4e5EJocwGnTKpL2Pvv9Wcpump",
      "type": "token",
      "attributes": {
       "address": "8cpDTZhpeDfBi1qyM5p4e5EJocwGnTKpL2Pvv9Wcpump",
       "name": "Po The Panda",
       "symbol": "PO",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/ggcgali3vn0mbsn2qfu749rlr3et",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_Fijt3VoxnvVFXNfxMkiyYRPtjV7yAetVjtWtSBLpump",
      "type": "token",
      "attributes": {
       "address": "Fijt3VoxnvVFXNfxMkiyYRPtjV7yAetVjtWtSBLpump",
       "name": "White Whale",
       "symbol": "WHITEWHALE",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/t9wjemr5sdi43abgg2slqm7phxlq",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_EkgTNhvgGCkVRSy8EZabqZiD9fFXQdeisorWEt6Cpump",
      "type": "token",
      "attributes": {
       "address": "EkgTNhvgGCkVRSy8EZabqZiD9fFXQdeisorWEt6Cpump",
       "name": "Real Niga",
       "symbol": "Real Niga",
       "decimals": 6,
       "image_url": null,
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_CJiGTwdY4bCiFuWsgrd4JX4DrFA2S1gmcz6jvDuEpump",
      "type": "token",
      "attributes": {
       "address": "CJiGTwdY4bCiFuWsgrd4JX4DrFA2S1gmcz6jvDuEpump",
       "name": "MoonChacha",
       "symbol": "MCH",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/04anqaomujab0rfu8fx19ul4djx1",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_FqKcGkt96dQhAhpF5jenjHUSJ7XA8MNQeST83GSgpump",
      "type": "token",
      "attributes": {
       "address": "FqKcGkt96dQhAhpF5jenjHUSJ7XA8MNQeST83GSgpump",
       "name": "ThrobbingCoin",
       "symbol": "THROBBING",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/tk14mot8ssbjgwdig0ag8d9cacsl",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_B24PgEmhJ5Bn6PTAnvZF4iw43nMtPqesYMddi3e2pump",
      "type": "token",
      "attributes": {
       "address": "B24PgEmhJ5Bn6PTAnvZF4iw43nMtPqesYMddi3e2pump",
       "name": "The Amazon Monkey",
       "symbol": "ELIZABETH",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/umij43nb4blqqiqoe1wttu85kk6l",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_DYgsqFRezhb7cXiaDTjMwkq9Qv5eUeGYzEvj6xj6pump",
      "type": "token",
      "attributes": {
       "address": "DYgsqFRezhb7cXiaDTjMwkq9Qv5eUeGYzEvj6xj6pump",
       "name": "PUMP FUN ONLY UP 💹💹💹",
       "symbol": "FOMO",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/tucnqetf1dx2jfh8q5zzcml1zafa",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
      "type": "token",
      "attributes": {
       "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
       "name": "USD Coin",
       "symbol": "USDC",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/6319/large/USDC.png?1769615602",
       "coingecko_coin_id": "usd-coin"
      }
     },
     {
      "id": "solana_FRn7WGWvPj5egkpz8QFjoPjxLMnKDEUNivBokJvupump",
      "type": "token",
      "attributes": {
       "address": "FRn7WGWvPj5egkpz8QFjoPjxLMnKDEUNivBokJvupump",
       "name": "Baby tapirs",
       "symbol": "TaripsCoin",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/g0vfjk1aaqgnyjxxcihbqb8w7q89",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_3x59QMBoRxhW5x1NNBF3zUEa4rYyD5nJ3M8nTY7Qpump",
      "type": "token",
      "attributes": {
       "address": "3x59QMBoRxhW5x1NNBF3zUEa4rYyD5nJ3M8nTY7Qpump",
       "name": "Ghosti",
       "symbol": "Ghosti",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/mgk4zju1nujnwbgz0kmc9stiraxp",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "solana_pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
      "type": "token",
      "attributes": {
       "address": "pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
       "name": "Phantom Staked SOL",
       "symbol": "PSOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/55849/large/PSOL.png?1747410026",
       "coingecko_coin_id": "phantom-staked-sol"
      }
     },
     {
      "id": "solana_BirfQevELX2vrtR6aT8VtUYh6hBke9xUHsGjZ5RPM9xc",
      "type": "token",
      "attributes": {
       "address": "BirfQevELX2vrtR6aT8VtUYh6hBke9xUHsGjZ5RPM9xc",
       "name": "羊foryou",
       "symbol": "我羊你啊",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/n00m669q0xl66f03tq16k1e2twrc",
       "coingecko_coin_id": null
      }
     },
     {
      "id": "pumpswap",
      "type": "dex",
      "attributes": {
       "name": "PumpSwap"
      }
     },
     {
      "id": "meteora-dbc",
      "type": "dex",
      "attributes": {
       "name": "Meteora DBC"
      }
     },
     {
      "id": "solana_EnYy5XA5kSGe7y51mZRCoAXv6PFuHWJgabDXqhLpump",
      "type": "token",
      "attributes": {
       "address": "EnYy5XA5kSGe7y51mZRCoAXv6PFuHWJgabDXqhLpump",
       "name": "Level",
       "symbol": "LEVEL",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/vvj47dpglhs97dums1s8t3ttp8zd",
       "coingecko_coin_id": null
      }
     }
    ]
   }
  },
  {
   "id": "led_5a5b6af0",
   "label": "/onchain/networks/solana/tokens/{address}/info",
   "endpoint": "GET /onchain/networks/solana/tokens/{address}/info",
   "timestamp": "2026-12-12T10:08:01.524Z",
   "sha256": "ad5d9bc7b81113b7877ceee7af891e85d0d876274abac4da022d1653a1988f41",
   "methodology": "Token info enrichment (GT score, authorities, holders) for base tokens of selected pools.",
   "verified": true,
   "transport": "coingecko-mcp-keyless",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "payloadBytes": 17956,
   "payload": {
    "DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX": {
     "data": {
      "id": "solana_DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX",
      "type": "token",
      "attributes": {
       "address": "DdJ8BFHzfDmGji7nMof4k2i9Mhjj3HxmXSNQ3CEvyviX",
       "name": "Quantum Resistant Ledger",
       "symbol": "QRL",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/0hqrwopx98krbxc0e9pdo1vd81eq",
       "image": {
        "thumb": "https://assets.geckoterminal.com/m903dpy64slqe8oag1blcjdnlnzx",
        "small": "https://assets.geckoterminal.com/g6fvj2ur288hkxq5tcy3ltkbccft",
        "large": "https://assets.geckoterminal.com/0hqrwopx98krbxc0e9pdo1vd81eq"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://theqrl.org"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "QRLedger",
       "description": null,
       "gt_score": 80.25974025974025,
       "gt_score_details": {
        "pool": 77.143,
        "transaction": 100,
        "creation": 0,
        "info": 60,
        "holders": 78.75
       },
       "gt_verified": false,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 2022,
        "distribution_percentage": {
         "top_10": "95.8843",
         "11_20": "2.4385",
         "21_40": "1.5456",
         "rest": "0.1316"
        },
        "last_updated": "2026-12-12T10:07:20Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "H6qeaBepTkaYcuSbNp5PBxadBsHPRX3BcCNsQK6rmMW8",
       "developer_holding_percentage": "0.0"
      }
     }
    },
    "N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr": {
     "data": {
      "id": "solana_N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr",
      "type": "token",
      "attributes": {
       "address": "N1uk2M3W9tLuzu1KQuH3xaumZRqpMRykD5oCd6sMkzr",
       "name": "Trump 2026 Coin",
       "symbol": "2026",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/4ltaiic6tb1lhshdr1vxmpgs3cgh",
       "image": {
        "thumb": "https://assets.geckoterminal.com/osh0sbkr7y7as3dpd1nmh8yb0mlz",
        "small": "https://assets.geckoterminal.com/eabo9x4710foa0olehpbcue4tlia",
        "large": "https://assets.geckoterminal.com/4ltaiic6tb1lhshdr1vxmpgs3cgh"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://www.coinnews.net/2026/12/11/us-mints-17-ounce-2026-trump-gold-coins-head-to-auction"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "PetaIS0L/status/2131655475418497157",
       "description": "Created on https://www.coinnews.net/2026/12/11/us-mints-17-ounce-2026-trump-gold-coins-head-to-auction",
       "gt_score": 73.5064935064935,
       "gt_score_details": {
        "pool": 65.714,
        "transaction": 100,
        "creation": 0,
        "info": 60,
        "holders": 72.5
       },
       "gt_verified": false,
       "categories": [
        "Donald Trump",
        "Us Presidential Election 2024"
       ],
       "gt_category_ids": [
        "donald-trump",
        "us-presidential-election-2024"
       ],
       "holders": {
        "count": 1587,
        "distribution_percentage": {
         "top_10": "98.6451",
         "11_20": "0.8504",
         "21_40": "0.4066",
         "rest": "0.0979"
        },
        "last_updated": "2026-12-12T10:07:21Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "5tdMxEMMCt3ZQYhNv9De3CfKbxyJpQ1j7MWVD1WspkBL",
       "developer_holding_percentage": "0.12"
      }
     }
    },
    "9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo": {
     "data": {
      "id": "solana_9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo",
      "type": "token",
      "attributes": {
       "address": "9KZRa4AXHVZ8saZgb7mNnDAiZoNu8ojBBwWjwMXGtyo",
       "name": "Quantum Resistant Ledger",
       "symbol": "QRL",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/ke8p44z3igvz9n8se4sktv08o5qz",
       "image": {
        "thumb": "https://assets.geckoterminal.com/dsbwwed3b8uyn1xy9t8o2epyxrga",
        "small": "https://assets.geckoterminal.com/mlwlplzgcaewgnkchxti86n3x4r4",
        "large": "https://assets.geckoterminal.com/ke8p44z3igvz9n8se4sktv08o5qz"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://theqrl.org"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "QRLedger",
       "description": "Created on https://theqrl.org",
       "gt_score": 78.7012987012987,
       "gt_score_details": {
        "pool": 65.714,
        "transaction": 100,
        "creation": 0,
        "info": 60,
        "holders": 85
       },
       "gt_verified": false,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 1279,
        "distribution_percentage": {
         "top_10": "98.2518",
         "11_20": "1.1582",
         "21_40": "0.51",
         "rest": "0.08"
        },
        "last_updated": "2026-12-12T10:07:26Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "E64hyA2GWW2yDVB6gLzPcmZVHsJ2ygvWkyvnfz5fKkYw",
       "developer_holding_percentage": "0.12"
      }
     }
    },
    "So11111111111111111111111111111111111111112": {
     "data": {
      "id": "solana_So11111111111111111111111111111111111111112",
      "type": "token",
      "attributes": {
       "address": "So11111111111111111111111111111111111111112",
       "name": "Wrapped SOL",
       "symbol": "SOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989",
       "image": {
        "thumb": "https://coin-images.coingecko.com/coins/images/21629/thumb/solana.jpg?1696520989",
        "small": "https://coin-images.coingecko.com/coins/images/21629/small/solana.jpg?1696520989",
        "large": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989"
       },
       "banner_image_url": null,
       "coingecko_coin_id": "wrapped-solana",
       "websites": [
        "https://solana.com"
       ],
       "discord_url": "https://discordapp.com/invite/pquxPsq",
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "solana",
       "description": "",
       "gt_score": 89.6103896103896,
       "gt_score_details": {
        "pool": 85.714,
        "transaction": 100,
        "creation": 0,
        "info": 100,
        "holders": 87.5
       },
       "gt_verified": true,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 3923955,
        "distribution_percentage": {
         "top_10": "59.6826",
         "11_20": "4.6099",
         "21_40": "3.9719",
         "rest": "31.7356"
        },
        "last_updated": "2026-12-12T10:06:11Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": null,
       "developer_holding_percentage": null
      }
     }
    },
    "7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS": {
     "data": {
      "id": "solana_7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
      "type": "token",
      "attributes": {
       "address": "7x7gRqz2khJiixmJHwo5VhrKZ3CRHRfLhY9DXrWg17RS",
       "name": "predict",
       "symbol": "PREDICT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/9plokjfzf7t1ayw064e1143e3erm",
       "image": {
        "thumb": "https://assets.geckoterminal.com/447crhxc4cjiycgg1eh90xcd4to6",
        "small": "https://assets.geckoterminal.com/hjkcyxnwumx0z2187tf6rs6xvwly",
        "large": "https://assets.geckoterminal.com/9plokjfzf7t1ayw064e1143e3erm"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://predict.fun"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": "predictzh",
       "twitter_handle": "predictdotfun",
       "description": "Powering prediction markets on \n@binance\n.\n🔮http://discord.gg/predictdotfun\n💬https://t.me/predictzh",
       "gt_score": 31.68831168831169,
       "gt_score_details": {
        "pool": 77.143,
        "transaction": 100,
        "creation": 0,
        "info": 80,
        "holders": 35
       },
       "gt_verified": false,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 2950,
        "distribution_percentage": {
         "top_10": "69.2372",
         "11_20": "19.9802",
         "21_40": "10.5921",
         "rest": "0.1905"
        },
        "last_updated": "2026-12-12T10:07:24Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "Guv9jBqUJmGeBQPXfUfyFz23q3BRhRd6wMrysqZS5WPd",
       "developer_holding_percentage": "43.25"
      }
     }
    },
    "3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump": {
     "data": {
      "id": "solana_3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump",
      "type": "token",
      "attributes": {
       "address": "3yEaiiDXzAsvSkEpoksMH6UPMhoMym1bwDTfqyd4pump",
       "name": "Heartbeat",
       "symbol": "BEAT",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/ydccg37chrfbx0035csqi1msfssd",
       "image": {
        "thumb": "https://assets.geckoterminal.com/utgdy7dygvi0ish7zcatg55gk0o8",
        "small": "https://assets.geckoterminal.com/c6uiikuvvs1o9w4i9k7x6vow8wbq",
        "large": "https://assets.geckoterminal.com/ydccg37chrfbx0035csqi1msfssd"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://hrtbt.fun"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "use_heartbeat/status/2131618583729902004",
       "description": "Heartbeat makes your chart beat non-stop, every single second.",
       "gt_score": 68.31168831168831,
       "gt_score_details": {
        "pool": 51.429,
        "transaction": 100,
        "creation": 0,
        "info": 60,
        "holders": 72.5
       },
       "gt_verified": false,
       "categories": [
        "Pump Fun"
       ],
       "gt_category_ids": [
        "pump-fun"
       ],
       "holders": {
        "count": 4512,
        "distribution_percentage": {
         "top_10": "22.1051",
         "11_20": "9.3877",
         "21_40": "9.7519",
         "rest": "58.7553"
        },
        "last_updated": "2026-12-12T10:07:00Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "4Hm5hMKSwjiu8aZM7bGZBMVr1pNsjYuTDshCbHpWvzHV",
       "developer_holding_percentage": "0.0",
       "launchpad_details": {
        "graduation_percentage": 100,
        "completed": true,
        "completed_at": "2026-12-12T05:15:17.000Z",
        "migrated_destination_pool_address": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2"
       }
      }
     }
    },
    "4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump": {
     "data": {
      "id": "solana_4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump",
      "type": "token",
      "attributes": {
       "address": "4NkMPqFdaEZdXBcXUxrH8zSgVf15faneAjbYtwxSpump",
       "name": "Quantum Doge",
       "symbol": "QOGE",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/2ii60ch5htphyekci52sr6cn9cuk",
       "image": {
        "thumb": "https://assets.geckoterminal.com/mmbvqjoxcwjxgsa8h1dfw7aonwc7",
        "small": "https://assets.geckoterminal.com/x7nosyih1t8fo6svc9tqnnh9hhjj",
        "large": "https://assets.geckoterminal.com/2ii60ch5htphyekci52sr6cn9cuk"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "ChainMinds_/status/2130863743135531430",
       "description": "Quantum Doge",
       "gt_score": 48.41201298701298,
       "gt_score_details": {
        "pool": 54.286,
        "transaction": 80,
        "creation": 0,
        "info": 40,
        "holders": 60
       },
       "gt_verified": false,
       "categories": [
        "Doge",
        "Animal"
       ],
       "gt_category_ids": [
        "doge",
        "animal"
       ],
       "holders": {
        "count": 3330,
        "distribution_percentage": {
         "top_10": "65.8303",
         "11_20": "5.3555",
         "21_40": "2.8505",
         "rest": "25.9637"
        },
        "last_updated": "2026-12-12T10:06:44Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "4woM61hJSsB1pExjwWWmn258z2Wxp4MCLnpgv9wksQ7a",
       "developer_holding_percentage": "0.0",
       "launchpad_details": {
        "graduation_percentage": 100,
        "completed": true,
        "completed_at": "2026-12-12T04:39:13.000Z",
        "migrated_destination_pool_address": "3Zi1AMiUPzUdFge2ncoDdd2peVcM86rGZhVPGjimtYbx"
       }
      }
     }
    },
    "ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe": {
     "data": {
      "id": "solana_ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
      "type": "token",
      "attributes": {
       "address": "ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe",
       "name": "Anthropic - Backpack Securities",
       "symbol": "ANT",
       "decimals": 6,
       "image_url": null,
       "image": {
        "thumb": null,
        "small": null,
        "large": null
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": null,
       "description": "Tokenized shares of Anthropic (ANT).",
       "gt_score": 74.02597402597402,
       "gt_score_details": {
        "pool": 57.143,
        "transaction": 100,
        "creation": 50,
        "info": 20,
        "holders": 87.5
       },
       "gt_verified": false,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 31238,
        "distribution_percentage": {
         "top_10": "60.4788",
         "11_20": "11.5371",
         "21_40": "9.998",
         "rest": "17.9861"
        },
        "last_updated": "2026-12-12T10:05:23Z"
       },
       "mint_authority": "yes",
       "freeze_authority": "yes",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "CV1cAAtgtgUMkPeTPXZSDyfrjNnaEwFmALMD9phLFKeu",
       "developer_holding_percentage": "0.0"
      }
     }
    },
    "pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL": {
     "data": {
      "id": "solana_pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
      "type": "token",
      "attributes": {
       "address": "pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL",
       "name": "Phantom Staked SOL",
       "symbol": "PSOL",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/55849/large/PSOL.png?1747410026",
       "image": {
        "thumb": "https://coin-images.coingecko.com/coins/images/55849/thumb/PSOL.png?1747410026",
        "small": "https://coin-images.coingecko.com/coins/images/55849/small/PSOL.png?1747410026",
        "large": "https://coin-images.coingecko.com/coins/images/55849/large/PSOL.png?1747410026"
       },
       "banner_image_url": null,
       "coingecko_coin_id": "phantom-staked-sol",
       "websites": [
        "https://phantom.com"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "phantom",
       "description": "Phantom Liquid Staking Token. Liquid Staking with Phantom Staked Solana - deposit SOL into the Phantom stake pool to get PSOL, which grows with your stake. Redeem your PSOL later for your initial amount + accrued rewards or use it in DeFi. Liquid Staking with Phantom Staked Solana provides higher average rewards versus native Solana staking by sharing in MEV tips and priority fees earned, and leverages the Solana stake pool program, which has been audited 9 times.",
       "gt_score": 73.0157142857143,
       "gt_score_details": {
        "pool": 60,
        "transaction": 80,
        "creation": 100,
        "info": 100,
        "holders": 87.5
       },
       "gt_verified": true,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 118680,
        "distribution_percentage": {
         "top_10": "16.418",
         "11_20": "6.1776",
         "21_40": "8.1285",
         "rest": "69.2759"
        },
        "last_updated": "2026-12-12T10:06:00Z"
       },
       "mint_authority": "yes",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "6JqunQtHkPdP1rQAvV5tgmwiCAwQ1DCcDnGpTmx9ywV",
       "developer_holding_percentage": "0.0"
      }
     }
    },
    "HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump": {
     "data": {
      "id": "solana_HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump",
      "type": "token",
      "attributes": {
       "address": "HSvdX4Z7UfMDcPtVZQtMNSDqchJqs6FAygCXuHCkpump",
       "name": "Claudeligula",
       "symbol": "CALYPSO",
       "decimals": 6,
       "image_url": "https://assets.geckoterminal.com/2qs2ipbm2ofsuqg95spbpojx9lou",
       "image": {
        "thumb": "https://assets.geckoterminal.com/but2b26kamv4vs0wcyzlhxhpo5bw",
        "small": "https://assets.geckoterminal.com/5fsbrt1g5v1c818vdxumklpwqvsx",
        "large": "https://assets.geckoterminal.com/2qs2ipbm2ofsuqg95spbpojx9lou"
       },
       "banner_image_url": null,
       "coingecko_coin_id": null,
       "websites": [
        "https://x.com/claudeligula"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "OwnTheW0rld/status/2131480458181452100",
       "description": null,
       "gt_score": 51.21477272727273,
       "gt_score_details": {
        "pool": 48.571,
        "transaction": 100,
        "creation": 0,
        "info": 60,
        "holders": 66.25
       },
       "gt_verified": false,
       "categories": [
        "Pump Fun"
       ],
       "gt_category_ids": [
        "pump-fun"
       ],
       "holders": {
        "count": 4862,
        "distribution_percentage": {
         "top_10": "17.3481",
         "11_20": "10.1033",
         "21_40": "14.2025",
         "rest": "58.3461"
        },
        "last_updated": "2026-12-12T10:07:14Z"
       },
       "mint_authority": null,
       "freeze_authority": null,
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "AoWbX2K23Hrjyqr9mVB4d3ZYt7W5LrRwEep6WiF6W2u",
       "developer_holding_percentage": "0.0",
       "launchpad_details": {
        "graduation_percentage": 100,
        "completed": true,
        "completed_at": "2026-12-11T20:10:12.000Z",
        "migrated_destination_pool_address": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh"
       }
      }
     }
    },
    "DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV": {
     "data": {
      "id": "solana_DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV",
      "type": "token",
      "attributes": {
       "address": "DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV",
       "name": "Doodles",
       "symbol": "DOOD",
       "decimals": 9,
       "image_url": "https://coin-images.coingecko.com/coins/images/54399/large/dood.png?1774374789",
       "image": {
        "thumb": "https://coin-images.coingecko.com/coins/images/54399/thumb/dood.png?1774374789",
        "small": "https://coin-images.coingecko.com/coins/images/54399/small/dood.png?1774374789",
        "large": "https://coin-images.coingecko.com/coins/images/54399/large/dood.png?1774374789"
       },
       "banner_image_url": null,
       "coingecko_coin_id": "doodles",
       "websites": [
        "https://www.doodles.app"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": null,
       "twitter_handle": "doodles",
       "description": "Doodles is a next-generation entertainment company focused on immersive storytelling through the creation and distribution of live and digital experiences, original content, and lifestyle products.\n\nDoodles mission is to define the standard for immersive storytelling and color the world with joy.",
       "gt_score": 83.37662337662339,
       "gt_score_details": {
        "pool": 77.143,
        "transaction": 80,
        "creation": 100,
        "info": 100,
        "holders": 87.5
       },
       "gt_verified": true,
       "categories": [],
       "gt_category_ids": [],
       "holders": {
        "count": 108807,
        "distribution_percentage": {
         "top_10": "66.4002",
         "11_20": "11.1672",
         "21_40": "7.7358",
         "rest": "14.6968"
        },
        "last_updated": "2026-12-12T10:06:34Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "EcT5HwcEpe8bXpnYczVbx1REaU4w1qr1S6bEDZKyat4B",
       "developer_holding_percentage": "0.0"
      }
     }
    },
    "9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump": {
     "data": {
      "id": "solana_9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump",
      "type": "token",
      "attributes": {
       "address": "9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump",
       "name": "DogWifJob",
       "symbol": "JOB",
       "decimals": 6,
       "image_url": "https://coin-images.coingecko.com/coins/images/102179816/large/dogwifjob.jpg?1793164905",
       "image": {
        "thumb": "https://coin-images.coingecko.com/coins/images/102179816/thumb/dogwifjob.jpg?1793164905",
        "small": "https://coin-images.coingecko.com/coins/images/102179816/small/dogwifjob.jpg?1793164905",
        "large": "https://coin-images.coingecko.com/coins/images/102179816/large/dogwifjob.jpg?1793164905"
       },
       "banner_image_url": "https://assets.geckoterminal.com/tdquu4wdsrapcwlepj6285cv2e5p",
       "coingecko_coin_id": "dogwifjob",
       "websites": [
        "https://dogwifjob.com"
       ],
       "discord_url": null,
       "farcaster_url": null,
       "zora_url": null,
       "telegram_handle": "dogwifjob",
       "twitter_handle": "dogwifjob_sol",
       "description": "",
       "gt_score": 85.45454545454545,
       "gt_score_details": {
        "pool": 77.143,
        "transaction": 100,
        "creation": 100,
        "info": 100,
        "holders": 85
       },
       "gt_verified": true,
       "categories": [
        "Pump Fun",
        "With Something",
        "Dog",
        "Animal"
       ],
       "gt_category_ids": [
        "pump-fun",
        "with-something",
        "dog",
        "animal"
       ],
       "holders": {
        "count": 2833,
        "distribution_percentage": {
         "top_10": "10.7814",
         "11_20": "4.7651",
         "21_40": "8.3191",
         "rest": "76.1344"
        },
        "last_updated": "2026-12-12T10:07:26Z"
       },
       "mint_authority": "no",
       "freeze_authority": "no",
       "is_honeypot": "unknown",
       "is_nsfw": false,
       "developer_address": "BjRpXg6AFH2MKF6GH8iT7aTSC21UNuaJhEtCc96FeHuo",
       "developer_holding_percentage": "1.04",
       "launchpad_details": {
        "graduation_percentage": null,
        "completed": false,
        "completed_at": null,
        "migrated_destination_pool_address": null
       }
      }
     }
    }
   }
  }
 ],
 "decisions": [
  {
   "id": "5hDQW86U",
   "time": "10:08:01",
   "pair": "QRL / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 47.51) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth v",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "662qnLAD",
   "time": "10:08:01",
   "pair": "2026 / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 47.46) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth v",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "5zA7M7ux",
   "time": "10:08:01",
   "pair": "QRL / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 41.60) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth v",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "Czfq3xZZ",
   "time": "10:08:01",
   "pair": "SOL / USDC",
   "decision": "WATCH",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "4P1nKjnW",
   "time": "10:08:01",
   "pair": "PREDICT / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 5.11) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "8sKQHfjN",
   "time": "10:08:01",
   "pair": "SOL / USDC",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 4.94) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "12y22NrW",
   "time": "10:08:01",
   "pair": "BEAT / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 3.67) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "31vNW5aH",
   "time": "10:08:01",
   "pair": "QOGE / SOL",
   "decision": "INVESTIGATE",
   "reason": "H1: Elevated churn (volume/reserve 4.31) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "FJs4LN9S",
   "time": "10:08:01",
   "pair": "ANT / USDC",
   "decision": "AVOID",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "3XLkRVg6",
   "time": "10:08:01",
   "pair": "PSOL / SOL",
   "decision": "AVOID",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "5enUU5Q6",
   "time": "10:08:01",
   "pair": "CALYPSO / ANT",
   "decision": "INVESTIGATE",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "5KXE8RMF",
   "time": "10:08:01",
   "pair": "DOOD / USDC",
   "decision": "INVESTIGATE",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "HAUVBmNt",
   "time": "10:08:01",
   "pair": "JOB / SOL",
   "decision": "INVESTIGATE",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "high"
  },
  {
   "id": "FCiJLAZd",
   "time": "10:08:01",
   "pair": "FRONTIER / SOL",
   "decision": "INVESTIGATE",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "medium"
  },
  {
   "id": "HdngvFTY",
   "time": "10:08:01",
   "pair": "TWO / SOL",
   "decision": "WATCH",
   "reason": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceId": "led_8247ee57",
   "confidence": "medium"
  }
 ],
 "briefs": [
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_5hDQW86U",
   "pair": "QRL / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 47.51) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $130163 is moderate ($50k–$250k). (reserve_in_usd=130162.6058)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 47.51 (>= 3) — extreme churn relative to depth. (ratio=47.507)",
    "price_volatility_h1 [WARN]: 1h move 22.2% — volatile. (h1=22.192)",
    "pool_age [FAIL]: Pool age 1.6h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-12T08:34:51Z)",
    "sell_pressure_h1 [PASS]: Sell share 34% (< 55%). (sell_share=0.339)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 80.25974025974025 strong; top holders 95.8843% concentrated (gt=80.25974025974025 topHoldersPct=95.8843 holders=2022)"
   ],
   "evidenceAgainst": [
    "1h volume is 47.51x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Price moved 22.2% in 1h — sharp moves in thin pools amplify slippage and manipulation risk.",
    "Pool is 1.6h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 48/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_662qnLAD",
   "pair": "2026 / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 47.46) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $93816 is moderate ($50k–$250k). (reserve_in_usd=93815.8717)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 47.46 (>= 3) — extreme churn relative to depth. (ratio=47.463)",
    "price_volatility_h1 [WARN]: 1h move 16.8% — volatile. (h1=16.785)",
    "pool_age [FAIL]: Pool age 1.2h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-12T08:58:31Z)",
    "sell_pressure_h1 [PASS]: Sell share 42% (< 55%). (sell_share=0.419)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 73.5064935064935 strong; top holders 98.6451% concentrated (gt=73.5064935064935 topHoldersPct=98.6451 holders=1587)"
   ],
   "evidenceAgainst": [
    "1h volume is 47.46x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Pool is 1.2h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 48/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux",
   "pair": "QRL / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 41.60) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $92716 is moderate ($50k–$250k). (reserve_in_usd=92716.1857)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 41.60 (>= 3) — extreme churn relative to depth. (ratio=41.599)",
    "price_volatility_h1 [WARN]: 1h move 35.2% — sharp. (h1=35.192)",
    "pool_age [FAIL]: Pool age 1.0h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-12T09:07:26Z)",
    "sell_pressure_h1 [PASS]: Sell share 39% (< 55%). (sell_share=0.394)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 78.7012987012987 strong; top holders 98.2518% concentrated (gt=78.7012987012987 topHoldersPct=98.2518 holders=1279)"
   ],
   "evidenceAgainst": [
    "1h volume is 41.60x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Price moved 35.2% in 1h — sharp moves in thin pools amplify slippage and manipulation risk.",
    "Pool is 1.0h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 52/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_Czfq3xZZ",
   "pair": "SOL / USDC",
   "decision": "WATCH",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [PASS]: Reserve $14346082 >= $250k. (reserve_in_usd=14346081.9764)",
    "volume_liquidity_churn [PASS]: 1h volume/reserve = 0.10 (< 0.5). (ratio=0.099)",
    "price_volatility_h1 [PASS]: |1h move| = 0.2% (< 10%). (h1=-0.207)",
    "pool_age [PASS]: Pool age 225d (>= 30d). (created=2026-05-01T00:00:06Z)",
    "sell_pressure_h1 [PASS]: Sell share 52% (< 55%). (sell_share=0.525)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 89.6103896103896 strong; top holders 59.6826% concentrated (gt=89.6103896103896 topHoldersPct=59.6826 holders=3923955)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "WATCH · risco 4/100 (low) · confiança 93/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.93
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW",
   "pair": "PREDICT / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 5.11) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $193226 is moderate ($50k–$250k). (reserve_in_usd=193225.901)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 5.11 (>= 3) — extreme churn relative to depth. (ratio=5.107)",
    "price_volatility_h1 [PASS]: |1h move| = 8.6% (< 10%). (h1=8.61)",
    "pool_age [FAIL]: Pool age 20.6h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-11T13:32:19Z)",
    "sell_pressure_h1 [PASS]: Sell share 17% (< 55%). (sell_share=0.172)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [FAIL]: GT Score 31.68831168831169 < 40; top holders 69.2372% concentrated (gt=31.68831168831169 topHoldersPct=69.2372 holders=2950)"
   ],
   "evidenceAgainst": [
    "1h volume is 5.11x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Pool is 20.6h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 47/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN",
   "pair": "SOL / USDC",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 4.94) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $92759 is moderate ($50k–$250k). (reserve_in_usd=92759.1141)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 4.94 (>= 3) — extreme churn relative to depth. (ratio=4.940)",
    "price_volatility_h1 [PASS]: |1h move| = 0.0% (< 10%). (h1=0.019)",
    "pool_age [PASS]: Pool age 225d (>= 30d). (created=2026-05-01T00:00:00Z)",
    "sell_pressure_h1 [PASS]: Sell share 54% (< 55%). (sell_share=0.537)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 89.6103896103896 strong; top holders 59.6826% concentrated (gt=89.6103896103896 topHoldersPct=59.6826 holders=3923955)"
   ],
   "evidenceAgainst": [
    "1h volume is 4.94x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "FDV is 8758x the reserve — valuation rests on a very thin market."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 26/100 (moderate) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_12y22NrW",
   "pair": "BEAT / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 3.67) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $64414 is moderate ($50k–$250k). (reserve_in_usd=64413.6271)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 3.67 (>= 3) — extreme churn relative to depth. (ratio=3.669)",
    "price_volatility_h1 [PASS]: |1h move| = 7.3% (< 10%). (h1=7.312)",
    "pool_age [FAIL]: Pool age 4.9h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-12T05:15:17Z)",
    "sell_pressure_h1 [PASS]: Sell share 44% (< 55%). (sell_share=0.443)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 68.31168831168831 moderate (gt=68.31168831168831 topHoldersPct=22.1051 holders=4512)"
   ],
   "evidenceAgainst": [
    "1h volume is 3.67x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Pool is 4.9h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 40/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_31vNW5aH",
   "pair": "QOGE / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H1: Elevated churn (volume/reserve 4.31) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $47349 is thin ($10k–$50k). (reserve_in_usd=47349.4109)",
    "volume_liquidity_churn [FAIL]: 1h volume/reserve = 4.31 (>= 3) — extreme churn relative to depth. (ratio=4.306)",
    "price_volatility_h1 [WARN]: 1h move 16.6% — volatile. (h1=16.645)",
    "pool_age [FAIL]: Pool age 5.5h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-12T04:39:40Z)",
    "sell_pressure_h1 [PASS]: Sell share 50% (< 55%). (sell_share=0.504)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [FAIL]: GT Score 48.41201298701298 moderate; top holders 65.8303% concentrated (gt=48.41201298701298 topHoldersPct=65.8303 holders=3330)"
   ],
   "evidenceAgainst": [
    "1h volume is 4.31x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud.",
    "Pool is 5.5h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 57/100 (elevated) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S",
   "pair": "ANT / USDC",
   "decision": "AVOID",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $165164 is moderate ($50k–$250k). (reserve_in_usd=165164.0975)",
    "volume_liquidity_churn [WARN]: 1h volume/reserve = 0.79 — elevated churn, investigate cause. (ratio=0.788)",
    "price_volatility_h1 [PASS]: |1h move| = 0.0% (< 10%). (h1=0.026)",
    "pool_age [WARN]: Pool age 22.6d (7–30d) — short track record. (created=2026-11-19T19:25:09Z)",
    "sell_pressure_h1 [PASS]: Sell share 45% (< 55%). (sell_share=0.448)",
    "token_authorities [FAIL]: Active mint+freeze authority — supply can change / accounts can be frozen by authority holder. (mint=active (address not disclosed) freeze=active (address not disclosed))",
    "gt_score_holders [WARN]: GT Score 74.02597402597402 strong; top holders 60.4788% concentrated (gt=74.02597402597402 topHoldersPct=60.4788 holders=31238)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "AVOID · risco 37/100 (moderate) · confiança 97/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.97
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6",
   "pair": "PSOL / SOL",
   "decision": "AVOID",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [PASS]: Reserve $786642 >= $250k. (reserve_in_usd=786642.061)",
    "volume_liquidity_churn [PASS]: 1h volume/reserve = 0.14 (< 0.5). (ratio=0.141)",
    "price_volatility_h1 [PASS]: |1h move| = 0.2% (< 10%). (h1=-0.204)",
    "pool_age [PASS]: Pool age 584d (>= 30d). (created=2025-05-06T22:48:04Z)",
    "sell_pressure_h1 [PASS]: Sell share 41% (< 55%). (sell_share=0.411)",
    "token_authorities [FAIL]: Active mint authority — supply can change / accounts can be frozen by authority holder. (mint=active (address not disclosed) freeze=null)",
    "gt_score_holders [PASS]: GT Score 73.0157142857143 strong (gt=73.0157142857143 topHoldersPct=16.418 holders=118680)"
   ],
   "evidenceAgainst": [
    "FDV is 123x the reserve — valuation rests on a very thin market."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "AVOID · risco 15/100 (low) · confiança 97/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.97
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_5enUU5Q6",
   "pair": "CALYPSO / ANT",
   "decision": "INVESTIGATE",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $131652 is moderate ($50k–$250k). (reserve_in_usd=131651.5939)",
    "volume_liquidity_churn [WARN]: 1h volume/reserve = 0.78 — elevated churn, investigate cause. (ratio=0.784)",
    "price_volatility_h1 [PASS]: |1h move| = 5.1% (< 10%). (h1=-5.148)",
    "pool_age [FAIL]: Pool age 14.0h (< 24h) — no track record; liquidity-pull risk unexcluded. (created=2026-12-11T20:10:12Z)",
    "sell_pressure_h1 [PASS]: Sell share 46% (< 55%). (sell_share=0.457)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 51.21477272727273 moderate (gt=51.21477272727273 topHoldersPct=17.3481 holders=4862)"
   ],
   "evidenceAgainst": [
    "Pool is 14.0h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
   ],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 31/100 (moderate) · confiança 93/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.93
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_5KXE8RMF",
   "pair": "DOOD / USDC",
   "decision": "INVESTIGATE",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [PASS]: Reserve $479620 >= $250k. (reserve_in_usd=479620.348)",
    "volume_liquidity_churn [PASS]: 1h volume/reserve = 0.20 (< 0.5). (ratio=0.198)",
    "price_volatility_h1 [WARN]: 1h move 10.4% — volatile. (h1=10.37)",
    "pool_age [PASS]: Pool age 582d (>= 30d). (created=2025-05-09T13:00:11Z)",
    "sell_pressure_h1 [WARN]: Sell share 63% — mild distribution. (sell_share=0.634)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [WARN]: GT Score 83.37662337662339 strong; top holders 66.4002% concentrated (gt=83.37662337662339 topHoldersPct=66.4002 holders=108807)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 15/100 (low) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_HAUVBmNt",
   "pair": "JOB / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $174971 is moderate ($50k–$250k). (reserve_in_usd=174971.2413)",
    "volume_liquidity_churn [WARN]: 1h volume/reserve = 0.51 — elevated churn, investigate cause. (ratio=0.513)",
    "price_volatility_h1 [WARN]: 1h move -11.1% — volatile. (h1=-11.064)",
    "pool_age [PASS]: Pool age 46d (>= 30d). (created=2026-10-27T19:13:28Z)",
    "sell_pressure_h1 [PASS]: Sell share 43% (< 55%). (sell_share=0.433)",
    "token_authorities [PASS]: Mint and freeze authorities reported revoked. (mint=null freeze=null (fields present))",
    "gt_score_holders [PASS]: GT Score 85.45454545454545 strong (gt=85.45454545454545 topHoldersPct=10.7814 holders=2833)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 20/100 (moderate) · confiança 100/100 (high). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 1.0
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_FCiJLAZd",
   "pair": "FRONTIER / SOL",
   "decision": "INVESTIGATE",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $62564 is moderate ($50k–$250k). (reserve_in_usd=62564.1318)",
    "volume_liquidity_churn [WARN]: 1h volume/reserve = 0.92 — elevated churn, investigate cause. (ratio=0.920)",
    "price_volatility_h1 [PASS]: |1h move| = 0.5% (< 10%). (h1=0.468)",
    "pool_age [PASS]: Pool age 58d (>= 30d). (created=2026-10-15T18:26:00Z)",
    "sell_pressure_h1 [PASS]: Sell share 46% (< 55%). (sell_share=0.465)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "token_authorities: Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
    "gt_score_holders: GT Score / holder concentration not verified (Analyst-level data may be required).",
    "Token info (authorities, GT Score, holders) was not retrieved this cycle — authority and concentration risk remain unverified.",
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "token info not retrieved (authorities, GT Score, holders unverified)",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "INVESTIGATE · risco 26/100 (moderate) · confiança 70/100 (medium). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.7
  },
  {
   "id": "brief_cycle_2026-12-12T10-07-55-150Z_HdngvFTY",
   "pair": "TWO / SOL",
   "decision": "WATCH",
   "hypothesis": "H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.",
   "evidenceFor": [
    "liquidity_depth [WARN]: Reserve $103911 is moderate ($50k–$250k). (reserve_in_usd=103911.4431)",
    "volume_liquidity_churn [PASS]: 1h volume/reserve = 0.42 (< 0.5). (ratio=0.422)",
    "price_volatility_h1 [PASS]: |1h move| = 2.8% (< 10%). (h1=2.782)",
    "pool_age [WARN]: Pool age 70.0h (1–7d) — very short track record. (created=2026-12-09T12:10:13Z)",
    "sell_pressure_h1 [PASS]: Sell share 50% (< 55%). (sell_share=0.502)"
   ],
   "evidenceAgainst": [],
   "insufficient": [
    "token_authorities: Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).",
    "gt_score_holders: GT Score / holder concentration not verified (Analyst-level data may be required).",
    "Token info (authorities, GT Score, holders) was not retrieved this cycle — authority and concentration risk remain unverified.",
    "No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.",
    "No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.",
    "token info not retrieved (authorities, GT Score, holders unverified)",
    "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
    "news/social catalyst cross-check not performed this cycle"
   ],
   "verdict": "WATCH · risco 30/100 (moderate) · confiança 70/100 (medium). Paper-only.",
   "evidenceId": "led_8247ee57",
   "confidence": 0.7
  }
 ],
 "alerts": [
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_5hDQW86U_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 47.51x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_5hDQW86U_young_pool",
   "time": "10:08",
   "level": "risk",
   "text": "Pool is 1.6h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_662qnLAD_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 47.46x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_662qnLAD_young_pool",
   "time": "10:08",
   "level": "risk",
   "text": "Pool is 1.2h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 41.60x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux_young_pool",
   "time": "10:08",
   "level": "risk",
   "text": "Pool is 1.0h old — no track record; rug/liquidity-pull risk cannot be excluded yet."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 5.11x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 4.94x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN_fdv_liquidity_gap",
   "time": "10:08",
   "level": "risk",
   "text": "FDV is 8758x the reserve — valuation rests on a very thin market."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_12y22NrW_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 3.67x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_31vNW5aH_volume_liquidity_ratio",
   "time": "10:08",
   "level": "risk",
   "text": "1h volume is 4.31x the pool reserve — investigate cause (news, incentives, wash-like churn, thin book); not proof of fraud."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S_avoid",
   "time": "10:08",
   "level": "watch",
   "text": "Risk Gate scored 37/100 (moderate) — paper decision AVOID. See brief brief_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S for rule-by-rule reasons."
  },
  {
   "id": "alert_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6_avoid",
   "time": "10:08",
   "level": "watch",
   "text": "Risk Gate scored 15/100 (low) — paper decision AVOID. See brief brief_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6 for rule-by-rule reasons."
  }
 ],
 "paperRecords": [
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
   "poolName": "SOL / USDC",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 57.952780216122875,
   "reserveUsd": 92737.7438,
   "riskScore": 26,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_12y22NrW",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
   "poolName": "BEAT / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0006469998201277174,
   "reserveUsd": 64453.6169,
   "riskScore": 40,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_31vNW5aH",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
   "poolName": "QOGE / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 6.186298309942626e-05,
   "reserveUsd": 47335.6751,
   "riskScore": 57,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_2TAgfogn",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C",
   "poolName": "ZEC / SOL",
   "decision": "AVOID",
   "entryPriceUsd": 741.8526111316075,
   "reserveUsd": 2852117.6513,
   "riskScore": 27,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
   "poolName": "ANT / USDC",
   "decision": "AVOID",
   "entryPriceUsd": 121.56188581641058,
   "reserveUsd": 165177.9995,
   "riskScore": 37,
   "confidenceScore": 97,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
   "poolName": "PSOL / SOL",
   "decision": "AVOID",
   "entryPriceUsd": 64.1556448946367,
   "reserveUsd": 786367.3189,
   "riskScore": 15,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5enUU5Q6",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
   "poolName": "CALYPSO / ANT",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0016509241465850507,
   "reserveUsd": 132747.166,
   "riskScore": 31,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5KXE8RMF",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
   "poolName": "DOOD / USDC",
   "decision": "WATCH",
   "entryPriceUsd": 0.0013139605536390106,
   "reserveUsd": 478359.3099,
   "riskScore": 8,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_HAUVBmNt",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
   "poolName": "JOB / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0023619547186378904,
   "reserveUsd": 173932.6274,
   "riskScore": 33,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_FCiJLAZd",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
   "poolName": "FRONTIER / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.826151382740899,
   "reserveUsd": 62542.053,
   "riskScore": 26,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5hDQW86U",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "5hDQW86UhYkaxjLA3zjvQ8iSsZzYAe2e9yU71RHhmC2Z",
   "poolName": "QRL / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 7.606561815995658e-05,
   "reserveUsd": 129603.8282,
   "riskScore": 48,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 7.62426973584688e-05,
    "grossReturnPct": 0.233,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.308,
    "netReturnPct": -0.575,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.00007606561815995658 -> $0.0000762426973584688; gross 0.23%, fees ~0.5%, slippage ~0.308% on $100 notional vs reserve $129603.8282."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_662qnLAD",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "662qnLADjkNAapPs4JKfYG5Y1QYTBNrVGMR6A9qfAMCp",
   "poolName": "2026 / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 5.320695184308733e-05,
   "reserveUsd": 93581.1422,
   "riskScore": 48,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 5.3306118215524996e-05,
    "grossReturnPct": 0.186,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.427,
    "netReturnPct": -0.741,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.00005320695184308733 -> $0.000053306118215524996; gross 0.19%, fees ~0.5%, slippage ~0.427% on $100 notional vs reserve $93581.1422."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "5zA7M7uxrTuUGGhXtFRaMxvKXbFGTmiBsUmguycgK15s",
   "poolName": "QRL / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 5.271611676008118e-05,
   "reserveUsd": 92746.6239,
   "riskScore": 52,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 5.296097671073835e-05,
    "grossReturnPct": 0.464,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.43,
    "netReturnPct": -0.466,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.00005271611676008118 -> $0.00005296097671073835; gross 0.46%, fees ~0.5%, slippage ~0.43% on $100 notional vs reserve $92746.6239."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_Czfq3xZZ",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
   "poolName": "SOL / USDC",
   "decision": "WATCH",
   "entryPriceUsd": 57.79216836320031,
   "reserveUsd": 14339917.1714,
   "riskScore": 4,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 57.78711302095914,
    "grossReturnPct": -0.009,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.003,
    "netReturnPct": -0.512,
    "outcome": "inconclusive",
    "note": "Paper WATCH: entry $57.79216836320031 -> $57.78711302095914; gross -0.01%, fees ~0.5%, slippage ~0.003% on $100 notional vs reserve $14339917.1714."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_4P1nKjnW",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
   "poolName": "PREDICT / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.002721132265946849,
   "reserveUsd": 193388.6741,
   "riskScore": 47,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 0.002715986580063463,
    "grossReturnPct": -0.189,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.207,
    "netReturnPct": -0.896,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.002721132265946849 -> $0.002715986580063463; gross -0.19%, fees ~0.5%, slippage ~0.207% on $100 notional vs reserve $193388.6741."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
   "poolName": "SOL / USDC",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 57.952780216122875,
   "reserveUsd": 92737.7438,
   "riskScore": 26,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 57.96276530544664,
    "grossReturnPct": 0.017,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.43,
    "netReturnPct": -0.913,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $57.952780216122875 -> $57.96276530544664; gross 0.02%, fees ~0.5%, slippage ~0.43% on $100 notional vs reserve $92737.7438."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_12y22NrW",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.854Z",
   "poolAddress": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
   "poolName": "BEAT / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0006469998201277174,
   "reserveUsd": 64453.6169,
   "riskScore": 40,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.632Z",
    "exitPriceUsd": 0.000701623795368949,
    "grossReturnPct": 8.443,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.619,
    "netReturnPct": 7.324,
    "outcome": "profitable_sim",
    "note": "Paper INVESTIGATE: entry $0.0006469998201277174 -> $0.000701623795368949; gross 8.44%, fees ~0.5%, slippage ~0.619% on $100 notional vs reserve $64453.6169."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_31vNW5aH",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
   "poolName": "QOGE / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 6.186298309942626e-05,
   "reserveUsd": 47335.6751,
   "riskScore": 57,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.633Z",
    "exitPriceUsd": 6.188679963156009e-05,
    "grossReturnPct": 0.038,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.841,
    "netReturnPct": -1.303,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.00006186298309942626 -> $0.00006188679963156009; gross 0.04%, fees ~0.5%, slippage ~0.841% on $100 notional vs reserve $47335.6751."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_2TAgfogn",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C",
   "poolName": "ZEC / SOL",
   "decision": "AVOID",
   "entryPriceUsd": 741.8526111316075,
   "reserveUsd": 2852117.6513,
   "riskScore": 27,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.633Z",
    "exitPriceUsd": null,
    "grossReturnPct": null,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.014,
    "netReturnPct": null,
    "outcome": "inconclusive",
    "note": "Pool or price unavailable at evaluation time — outcome cannot be determined; recorded honestly as inconclusive."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
   "poolName": "ANT / USDC",
   "decision": "AVOID",
   "entryPriceUsd": 121.56188581641058,
   "reserveUsd": 165177.9995,
   "riskScore": 37,
   "confidenceScore": 97,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.633Z",
    "exitPriceUsd": 121.61898761405843,
    "grossReturnPct": 0.047,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.242,
    "netReturnPct": -0.695,
    "outcome": "missed_gain",
    "note": "Paper AVOID: entry $121.56188581641058 -> $121.61898761405843; gross 0.05%, fees ~0.5%, slippage ~0.242% on $100 notional vs reserve $165177.9995."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
   "poolName": "PSOL / SOL",
   "decision": "AVOID",
   "entryPriceUsd": 64.1556448946367,
   "reserveUsd": 786367.3189,
   "riskScore": 15,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.633Z",
    "exitPriceUsd": 64.16346688443252,
    "grossReturnPct": 0.012,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.051,
    "netReturnPct": -0.539,
    "outcome": "missed_gain",
    "note": "Paper AVOID: entry $64.1556448946367 -> $64.16346688443252; gross 0.01%, fees ~0.5%, slippage ~0.051% on $100 notional vs reserve $786367.3189."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5enUU5Q6",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.855Z",
   "poolAddress": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
   "poolName": "CALYPSO / ANT",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0016509241465850507,
   "reserveUsd": 132747.166,
   "riskScore": 31,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.634Z",
    "exitPriceUsd": 0.0016544529330113265,
    "grossReturnPct": 0.214,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.301,
    "netReturnPct": -0.587,
    "outcome": "losing_sim",
    "note": "Paper INVESTIGATE: entry $0.0016509241465850507 -> $0.0016544529330113265; gross 0.21%, fees ~0.5%, slippage ~0.301% on $100 notional vs reserve $132747.166."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_5KXE8RMF",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
   "poolName": "DOOD / USDC",
   "decision": "WATCH",
   "entryPriceUsd": 0.0013139605536390106,
   "reserveUsd": 478359.3099,
   "riskScore": 8,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.634Z",
    "exitPriceUsd": 0.0013133720499803698,
    "grossReturnPct": -0.045,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.084,
    "netReturnPct": -0.629,
    "outcome": "inconclusive",
    "note": "Paper WATCH: entry $0.0013139605536390106 -> $0.0013133720499803698; gross -0.04%, fees ~0.5%, slippage ~0.084% on $100 notional vs reserve $478359.3099."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_HAUVBmNt",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
   "poolName": "JOB / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0023619547186378904,
   "reserveUsd": 173932.6274,
   "riskScore": 33,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.634Z",
    "exitPriceUsd": 0.002382546475290464,
    "grossReturnPct": 0.872,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.23,
    "netReturnPct": 0.142,
    "outcome": "profitable_sim",
    "note": "Paper INVESTIGATE: entry $0.0023619547186378904 -> $0.002382546475290464; gross 0.87%, fees ~0.5%, slippage ~0.23% on $100 notional vs reserve $173932.6274."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-36-325Z_FCiJLAZd",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "poolAddress": "FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
   "poolName": "FRONTIER / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.826151382740899,
   "reserveUsd": 62542.053,
   "riskScore": 26,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "evaluated",
   "evaluation": {
    "evaluatedAtUtc": "2026-12-12T10:08:01.634Z",
    "exitPriceUsd": 0.8361185964630145,
    "grossReturnPct": 1.206,
    "estimatedSwapFeePct": 0.5,
    "estimatedSlippagePct": 0.638,
    "netReturnPct": 0.068,
    "outcome": "profitable_sim",
    "note": "Paper INVESTIGATE: entry $0.826151382740899 -> $0.8361185964630145; gross 1.21%, fees ~0.5%, slippage ~0.638% on $100 notional vs reserve $62542.053."
   },
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_5hDQW86U",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.637Z",
   "poolAddress": "5hDQW86UhYkaxjLA3zjvQ8iSsZzYAe2e9yU71RHhmC2Z",
   "poolName": "QRL / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 7.62426973584688e-05,
   "reserveUsd": 130162.6058,
   "riskScore": 48,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_662qnLAD",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.637Z",
   "poolAddress": "662qnLADjkNAapPs4JKfYG5Y1QYTBNrVGMR6A9qfAMCp",
   "poolName": "2026 / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 5.3306118215524996e-05,
   "reserveUsd": 93815.8717,
   "riskScore": 48,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.639Z",
   "poolAddress": "5zA7M7uxrTuUGGhXtFRaMxvKXbFGTmiBsUmguycgK15s",
   "poolName": "QRL / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 5.296097671073835e-05,
   "reserveUsd": 92716.1857,
   "riskScore": 52,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_Czfq3xZZ",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.639Z",
   "poolAddress": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
   "poolName": "SOL / USDC",
   "decision": "WATCH",
   "entryPriceUsd": 57.78711302095914,
   "reserveUsd": 14346081.9764,
   "riskScore": 4,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.639Z",
   "poolAddress": "4P1nKjnW8enijMRD7r9ueJT4ZuKrfRddC7K5boqTdyUy",
   "poolName": "PREDICT / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.002715986580063463,
   "reserveUsd": 193225.901,
   "riskScore": 47,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.639Z",
   "poolAddress": "8sKQHfjNhvmAw94PhfvfMcytmqW6jmxvwieYyzXCCPu",
   "poolName": "SOL / USDC",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 57.96276530544664,
   "reserveUsd": 92759.1141,
   "riskScore": 26,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_12y22NrW",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.639Z",
   "poolAddress": "12y22NrWKkEM7evms59xr8VFcBoLu1aqspmtv77DQXv2",
   "poolName": "BEAT / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.000701623795368949,
   "reserveUsd": 64413.6271,
   "riskScore": 40,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_31vNW5aH",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "31vNW5aHHeN1F7EGEATGPuWcv4xhPMAijhqDE7S2itHj",
   "poolName": "QOGE / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 6.188679963156009e-05,
   "reserveUsd": 47349.4109,
   "riskScore": 57,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt",
   "poolName": "ANT / USDC",
   "decision": "AVOID",
   "entryPriceUsd": 121.61898761405843,
   "reserveUsd": 165164.0975,
   "riskScore": 37,
   "confidenceScore": 97,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "3XLkRVg69AgwKAbnSjJpm3PB4QgVeXFEjiXfw5shWMBT",
   "poolName": "PSOL / SOL",
   "decision": "AVOID",
   "entryPriceUsd": 64.16346688443252,
   "reserveUsd": 786642.061,
   "riskScore": 15,
   "confidenceScore": 97,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_5enUU5Q6",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "5enUU5Q6FZhMa643KRhX2UrXyfs4dtCrvj9S4uSEEGCh",
   "poolName": "CALYPSO / ANT",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0016544529330113265,
   "reserveUsd": 131651.5939,
   "riskScore": 31,
   "confidenceScore": 93,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_5KXE8RMF",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "5KXE8RMF7iW9Ptn665AHfzsMFjYb4LV2Ta8eZEtsTwWC",
   "poolName": "DOOD / USDC",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.0013133720499803698,
   "reserveUsd": 479620.348,
   "riskScore": 15,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_HAUVBmNt",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "HAUVBmNthCFmG9SRXMvZ1GAXNpU955hkPdSAsC2cx4C8",
   "poolName": "JOB / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.002382546475290464,
   "reserveUsd": 174971.2413,
   "riskScore": 20,
   "confidenceScore": 100,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_FCiJLAZd",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "FCiJLAZd28MNbSFTCqkBR1iFWcngutemqePio8wqFE44",
   "poolName": "FRONTIER / SOL",
   "decision": "INVESTIGATE",
   "entryPriceUsd": 0.8361185964630145,
   "reserveUsd": 62564.1318,
   "riskScore": 26,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  },
  {
   "id": "paper_cycle_2026-12-12T10-07-55-150Z_HdngvFTY",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "timestampUtc": "2026-12-12T10:08:01.640Z",
   "poolAddress": "HdngvFTYVLFETcmv5ND3G3upH4yNR5r6NLyFUJtYD5mo",
   "poolName": "TWO / SOL",
   "decision": "WATCH",
   "entryPriceUsd": 0.001545887237220415,
   "reserveUsd": 103911.4431,
   "riskScore": 30,
   "confidenceScore": 70,
   "hypotheticalNotionalUsd": 100,
   "status": "open",
   "evaluation": null,
   "disclaimer": "Simulated paper decision only. No funds moved, no transaction signed. Returns are hypothetical and include estimated costs; they are not real performance."
  }
 ],
 "paperSummary": {
  "totalDecisions": 45,
  "open": 15,
  "evaluated": 30,
  "byDecision": {
   "INVESTIGATE": 31,
   "WATCH": 6,
   "AVOID": 8
  },
  "investigateAvgNetReturnPct": -0.369,
  "avoidAccuracyPct": 0,
  "watchMissedGainPct": 0,
  "methodology": "Paper only. INVESTIGATE = simulated long; WATCH = abstain-track; AVOID = simulated abstention scored on avoided loss. Costs: 0.25% swap fee each way + constant-product slippage on hypothetical notional. Past paper results do not predict real performance."
 },
 "activity": [
  {
   "id": "act_22146e61",
   "timestampUtc": "2026-12-12T10:07:21.836Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "cycle",
   "action": "cycle_started",
   "detail": "Autonomous scan started at 2026-12-12T10:07:21.835Z; network=solana; paper-only.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_0a32f308",
   "timestampUtc": "2026-12-12T10:07:25.257Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "discovery",
   "action": "pools_fetched",
   "detail": "Trending (1h), top-volume and new Solana pools fetched via CoinGecko MCP keyless (single execute call).",
   "status": "ok",
   "durationMs": 3418,
   "refs": []
  },
  {
   "id": "act_cb1a6d7d",
   "timestampUtc": "2026-12-12T10:07:25.340Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/trending_pools?duration=1h -> 20 pools; SHA-256 e4bce4004604… (41076 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_47b8af91"
   ]
  },
  {
   "id": "act_c488d97a",
   "timestampUtc": "2026-12-12T10:07:25.345Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc -> 20 pools; SHA-256 c40cddf38a63… (37897 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_ffd0a2a5"
   ]
  },
  {
   "id": "act_666ff61f",
   "timestampUtc": "2026-12-12T10:07:25.354Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/new_pools -> 20 pools; SHA-256 6903df41bf1b… (38696 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_601beb8e"
   ]
  },
  {
   "id": "act_8e6c6ee5",
   "timestampUtc": "2026-12-12T10:07:25.354Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "discovery",
   "action": "pools_selected",
   "detail": "60 unique pools scanned; top 15 by 1h volume selected for full analysis.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_cb9295ad",
   "timestampUtc": "2026-12-12T10:07:27.665Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "enrichment",
   "action": "token_info_enriched",
   "detail": "Token info for 12/14 base tokens (GT score, authorities, holders).",
   "status": "ok",
   "durationMs": 2310,
   "refs": [
    "led_4bced1c7"
   ]
  },
  {
   "id": "act_58b16179",
   "timestampUtc": "2026-12-12T10:07:27.751Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "risk",
   "action": "risk_assessed",
   "detail": "Risk Gate + Fingerprint + Confidence computed for 15 pools. Decisions: {\"INVESTIGATE\":10,\"WATCH\":2,\"AVOID\":3}. Refused conclusions: 0.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_09b29074",
   "timestampUtc": "2026-12-12T10:07:27.756Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_5hDQW86U"
   ]
  },
  {
   "id": "act_116c8099",
   "timestampUtc": "2026-12-12T10:07:27.762Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "2026 / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_662qnLAD"
   ]
  },
  {
   "id": "act_6956218f",
   "timestampUtc": "2026-12-12T10:07:27.762Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_5zA7M7ux"
   ]
  },
  {
   "id": "act_7b75817f",
   "timestampUtc": "2026-12-12T10:07:27.819Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PREDICT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_4P1nKjnW"
   ]
  },
  {
   "id": "act_28239d19",
   "timestampUtc": "2026-12-12T10:07:27.820Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "SOL / USDC: trigger \"high-severity anomaly: volume_liquidity_ratio, fdv_liquidity_gap\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_8sKQHfjN"
   ]
  },
  {
   "id": "act_7e914ccd",
   "timestampUtc": "2026-12-12T10:07:27.826Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "BEAT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_12y22NrW"
   ]
  },
  {
   "id": "act_1ed3570f",
   "timestampUtc": "2026-12-12T10:07:27.836Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QOGE / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/supported.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_31vNW5aH"
   ]
  },
  {
   "id": "act_f14695a6",
   "timestampUtc": "2026-12-12T10:07:27.836Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "ZEC / SOL: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: unresolved/supported/contradicted.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_2TAgfogn"
   ]
  },
  {
   "id": "act_513f839a",
   "timestampUtc": "2026-12-12T10:07:27.837Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "ANT / USDC: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_FJs4LN9S"
   ]
  },
  {
   "id": "act_03a51d82",
   "timestampUtc": "2026-12-12T10:07:27.840Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PSOL / SOL: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: supported/supported/contradicted.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-21-835Z_3XLkRVg6"
   ]
  },
  {
   "id": "act_35ce32af",
   "timestampUtc": "2026-12-12T10:07:27.852Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "paper",
   "action": "paper_decisions_recorded",
   "detail": "15 paper decisions recorded ($100 hypothetical notional each; no funds moved).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "paper_cycle_2026-12-12T10-07-21-835Z_5hDQW86U",
    "paper_cycle_2026-12-12T10-07-21-835Z_662qnLAD",
    "paper_cycle_2026-12-12T10-07-21-835Z_5zA7M7ux",
    "paper_cycle_2026-12-12T10-07-21-835Z_Czfq3xZZ",
    "paper_cycle_2026-12-12T10-07-21-835Z_4P1nKjnW",
    "paper_cycle_2026-12-12T10-07-21-835Z_8sKQHfjN",
    "paper_cycle_2026-12-12T10-07-21-835Z_12y22NrW",
    "paper_cycle_2026-12-12T10-07-21-835Z_31vNW5aH",
    "paper_cycle_2026-12-12T10-07-21-835Z_2TAgfogn",
    "paper_cycle_2026-12-12T10-07-21-835Z_FJs4LN9S",
    "paper_cycle_2026-12-12T10-07-21-835Z_3XLkRVg6",
    "paper_cycle_2026-12-12T10-07-21-835Z_5enUU5Q6",
    "paper_cycle_2026-12-12T10-07-21-835Z_5KXE8RMF",
    "paper_cycle_2026-12-12T10-07-21-835Z_HAUVBmNt",
    "paper_cycle_2026-12-12T10-07-21-835Z_FCiJLAZd"
   ]
  },
  {
   "id": "act_df1c21c6",
   "timestampUtc": "2026-12-12T10:07:27.861Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "alerts",
   "action": "alerts_emitted",
   "detail": "14 alerts emitted (11 high severity).",
   "status": "warn",
   "durationMs": null,
   "refs": [
    "alert_cycle_2026-12-12T10-07-21-835Z_5hDQW86U_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_5hDQW86U_young_pool",
    "alert_cycle_2026-12-12T10-07-21-835Z_662qnLAD_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_662qnLAD_young_pool",
    "alert_cycle_2026-12-12T10-07-21-835Z_5zA7M7ux_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_5zA7M7ux_young_pool",
    "alert_cycle_2026-12-12T10-07-21-835Z_4P1nKjnW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_8sKQHfjN_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_8sKQHfjN_fdv_liquidity_gap",
    "alert_cycle_2026-12-12T10-07-21-835Z_12y22NrW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_31vNW5aH_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-21-835Z_2TAgfogn_avoid",
    "alert_cycle_2026-12-12T10-07-21-835Z_FJs4LN9S_avoid",
    "alert_cycle_2026-12-12T10-07-21-835Z_3XLkRVg6_avoid"
   ]
  },
  {
   "id": "act_77650baa",
   "timestampUtc": "2026-12-12T10:07:27.941Z",
   "cycleId": "cycle_2026-12-12T10-07-21-835Z",
   "phase": "cycle",
   "action": "cycle_completed",
   "detail": "Cycle finished in 6104ms: 60 pools, 15 briefs, 10 investigations, 14 alerts, 0 errors.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_838eb960",
   "timestampUtc": "2026-12-12T10:07:36.329Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "cycle",
   "action": "cycle_started",
   "detail": "Autonomous scan started at 2026-12-12T10:07:36.325Z; network=solana; paper-only.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_537ca0df",
   "timestampUtc": "2026-12-12T10:07:39.347Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "discovery",
   "action": "pools_fetched",
   "detail": "Trending (1h), top-volume and new Solana pools fetched via CoinGecko MCP keyless (single execute call).",
   "status": "ok",
   "durationMs": 3017,
   "refs": []
  },
  {
   "id": "act_a4203e72",
   "timestampUtc": "2026-12-12T10:07:39.522Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/trending_pools?duration=1h -> 20 pools; SHA-256 e4bce4004604… (41076 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_cf5fe6db"
   ]
  },
  {
   "id": "act_7d48a0cf",
   "timestampUtc": "2026-12-12T10:07:39.532Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc -> 20 pools; SHA-256 c40cddf38a63… (37897 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_9ef462d6"
   ]
  },
  {
   "id": "act_5abb1813",
   "timestampUtc": "2026-12-12T10:07:39.539Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/new_pools -> 20 pools; SHA-256 6903df41bf1b… (38696 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_220fa965"
   ]
  },
  {
   "id": "act_3e5da6a8",
   "timestampUtc": "2026-12-12T10:07:39.540Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "discovery",
   "action": "pools_selected",
   "detail": "60 unique pools scanned; top 15 by 1h volume selected for full analysis.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_0c2d725d",
   "timestampUtc": "2026-12-12T10:07:41.746Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "enrichment",
   "action": "token_info_enriched",
   "detail": "Token info for 12/14 base tokens (GT score, authorities, holders).",
   "status": "ok",
   "durationMs": 2205,
   "refs": [
    "led_243fa37e"
   ]
  },
  {
   "id": "act_101fd39b",
   "timestampUtc": "2026-12-12T10:07:41.844Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "risk",
   "action": "risk_assessed",
   "detail": "Risk Gate + Fingerprint + Confidence computed for 15 pools. Decisions: {\"INVESTIGATE\":10,\"WATCH\":2,\"AVOID\":3}. Refused conclusions: 0.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_0cfefe95",
   "timestampUtc": "2026-12-12T10:07:41.846Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_5hDQW86U"
   ]
  },
  {
   "id": "act_b387b01a",
   "timestampUtc": "2026-12-12T10:07:41.847Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "2026 / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_662qnLAD"
   ]
  },
  {
   "id": "act_970db435",
   "timestampUtc": "2026-12-12T10:07:41.847Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux"
   ]
  },
  {
   "id": "act_5f279ea1",
   "timestampUtc": "2026-12-12T10:07:41.847Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PREDICT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_4P1nKjnW"
   ]
  },
  {
   "id": "act_03cda4b2",
   "timestampUtc": "2026-12-12T10:07:41.847Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "SOL / USDC: trigger \"high-severity anomaly: volume_liquidity_ratio, fdv_liquidity_gap\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN"
   ]
  },
  {
   "id": "act_843c4809",
   "timestampUtc": "2026-12-12T10:07:41.847Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "BEAT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_12y22NrW"
   ]
  },
  {
   "id": "act_3ae19661",
   "timestampUtc": "2026-12-12T10:07:41.848Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QOGE / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/supported.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_31vNW5aH"
   ]
  },
  {
   "id": "act_aeb1ff71",
   "timestampUtc": "2026-12-12T10:07:41.848Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "ZEC / SOL: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: unresolved/supported/contradicted.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_2TAgfogn"
   ]
  },
  {
   "id": "act_84b8cfbe",
   "timestampUtc": "2026-12-12T10:07:41.849Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "ANT / USDC: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S"
   ]
  },
  {
   "id": "act_1526b61a",
   "timestampUtc": "2026-12-12T10:07:41.850Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PSOL / SOL: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: supported/supported/contradicted.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6"
   ]
  },
  {
   "id": "act_f5b53aaa",
   "timestampUtc": "2026-12-12T10:07:41.853Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "paper",
   "action": "paper_evaluated",
   "detail": "15 earlier paper decisions evaluated against current prices (with estimated fees/slippage): QRL / SOL:losing_sim, 2026 / SOL:losing_sim, QRL / SOL:losing_sim, SOL / USDC:inconclusive, PREDICT / SOL:losing_sim, SOL / USDC:losing_sim, BEAT / SOL:losing_sim, QOGE / SOL:losing_sim, ZEC / SOL:missed_gain, ANT / USDC:missed_gain, PSOL / SOL:missed_gain, CALYPSO / ANT:losing_sim, DOOD / USDC:inconclusive, JOB / SOL:losing_sim, FRONTIER / SOL:losing_sim.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "paper_cycle_2026-12-12T10-07-21-835Z_5hDQW86U",
    "paper_cycle_2026-12-12T10-07-21-835Z_662qnLAD",
    "paper_cycle_2026-12-12T10-07-21-835Z_5zA7M7ux",
    "paper_cycle_2026-12-12T10-07-21-835Z_Czfq3xZZ",
    "paper_cycle_2026-12-12T10-07-21-835Z_4P1nKjnW",
    "paper_cycle_2026-12-12T10-07-21-835Z_8sKQHfjN",
    "paper_cycle_2026-12-12T10-07-21-835Z_12y22NrW",
    "paper_cycle_2026-12-12T10-07-21-835Z_31vNW5aH",
    "paper_cycle_2026-12-12T10-07-21-835Z_2TAgfogn",
    "paper_cycle_2026-12-12T10-07-21-835Z_FJs4LN9S",
    "paper_cycle_2026-12-12T10-07-21-835Z_3XLkRVg6",
    "paper_cycle_2026-12-12T10-07-21-835Z_5enUU5Q6",
    "paper_cycle_2026-12-12T10-07-21-835Z_5KXE8RMF",
    "paper_cycle_2026-12-12T10-07-21-835Z_HAUVBmNt",
    "paper_cycle_2026-12-12T10-07-21-835Z_FCiJLAZd"
   ]
  },
  {
   "id": "act_bf6c4444",
   "timestampUtc": "2026-12-12T10:07:41.856Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "paper",
   "action": "paper_decisions_recorded",
   "detail": "15 paper decisions recorded ($100 hypothetical notional each; no funds moved).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "paper_cycle_2026-12-12T10-07-36-325Z_5hDQW86U",
    "paper_cycle_2026-12-12T10-07-36-325Z_662qnLAD",
    "paper_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux",
    "paper_cycle_2026-12-12T10-07-36-325Z_Czfq3xZZ",
    "paper_cycle_2026-12-12T10-07-36-325Z_4P1nKjnW",
    "paper_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN",
    "paper_cycle_2026-12-12T10-07-36-325Z_12y22NrW",
    "paper_cycle_2026-12-12T10-07-36-325Z_31vNW5aH",
    "paper_cycle_2026-12-12T10-07-36-325Z_2TAgfogn",
    "paper_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S",
    "paper_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6",
    "paper_cycle_2026-12-12T10-07-36-325Z_5enUU5Q6",
    "paper_cycle_2026-12-12T10-07-36-325Z_5KXE8RMF",
    "paper_cycle_2026-12-12T10-07-36-325Z_HAUVBmNt",
    "paper_cycle_2026-12-12T10-07-36-325Z_FCiJLAZd"
   ]
  },
  {
   "id": "act_fe189c0a",
   "timestampUtc": "2026-12-12T10:07:41.858Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "alerts",
   "action": "alerts_emitted",
   "detail": "14 alerts emitted (11 high severity).",
   "status": "warn",
   "durationMs": null,
   "refs": [
    "alert_cycle_2026-12-12T10-07-36-325Z_5hDQW86U_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_5hDQW86U_young_pool",
    "alert_cycle_2026-12-12T10-07-36-325Z_662qnLAD_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_662qnLAD_young_pool",
    "alert_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux_young_pool",
    "alert_cycle_2026-12-12T10-07-36-325Z_4P1nKjnW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN_fdv_liquidity_gap",
    "alert_cycle_2026-12-12T10-07-36-325Z_12y22NrW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_31vNW5aH_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-36-325Z_2TAgfogn_avoid",
    "alert_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S_avoid",
    "alert_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6_avoid"
   ]
  },
  {
   "id": "act_0c4787e1",
   "timestampUtc": "2026-12-12T10:07:41.925Z",
   "cycleId": "cycle_2026-12-12T10-07-36-325Z",
   "phase": "cycle",
   "action": "cycle_completed",
   "detail": "Cycle finished in 5599ms: 60 pools, 15 briefs, 10 investigations, 14 alerts, 0 errors.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_b578bcbe",
   "timestampUtc": "2026-12-12T10:07:55.151Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "cycle",
   "action": "cycle_started",
   "detail": "Autonomous scan started at 2026-12-12T10:07:55.150Z; network=solana; paper-only.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_dd8c897b",
   "timestampUtc": "2026-12-12T10:07:59.558Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "discovery",
   "action": "pools_fetched",
   "detail": "Trending (1h), top-volume and new Solana pools fetched via CoinGecko MCP keyless (single execute call).",
   "status": "ok",
   "durationMs": 4405,
   "refs": []
  },
  {
   "id": "act_8f7fbd6c",
   "timestampUtc": "2026-12-12T10:07:59.720Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/trending_pools?duration=1h -> 20 pools; SHA-256 549fa580ed7e… (41135 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_8247ee57"
   ]
  },
  {
   "id": "act_e88c71c7",
   "timestampUtc": "2026-12-12T10:07:59.729Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc -> 20 pools; SHA-256 ccfe081b0f5b… (37885 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_a1b511ff"
   ]
  },
  {
   "id": "act_58143d53",
   "timestampUtc": "2026-12-12T10:07:59.734Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "evidence",
   "action": "snapshot_recorded",
   "detail": "GET /onchain/networks/solana/new_pools -> 20 pools; SHA-256 31a11e78ebaa… (39009 bytes).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "led_74fc6b56"
   ]
  },
  {
   "id": "act_0d2f5895",
   "timestampUtc": "2026-12-12T10:07:59.735Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "discovery",
   "action": "pools_selected",
   "detail": "59 unique pools scanned; top 15 by 1h volume selected for full analysis.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_04915082",
   "timestampUtc": "2026-12-12T10:08:01.532Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "enrichment",
   "action": "token_info_enriched",
   "detail": "Token info for 12/14 base tokens (GT score, authorities, holders).",
   "status": "ok",
   "durationMs": 1796,
   "refs": [
    "led_5a5b6af0"
   ]
  },
  {
   "id": "act_354f4e88",
   "timestampUtc": "2026-12-12T10:08:01.560Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "risk",
   "action": "risk_assessed",
   "detail": "Risk Gate + Fingerprint + Confidence computed for 15 pools. Decisions: {\"INVESTIGATE\":11,\"WATCH\":2,\"AVOID\":2}. Refused conclusions: 0.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  },
  {
   "id": "act_e472cb24",
   "timestampUtc": "2026-12-12T10:08:01.625Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_5hDQW86U"
   ]
  },
  {
   "id": "act_d9786d0b",
   "timestampUtc": "2026-12-12T10:08:01.627Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "2026 / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_662qnLAD"
   ]
  },
  {
   "id": "act_0cab4f1c",
   "timestampUtc": "2026-12-12T10:08:01.627Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QRL / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio, young_pool\" -> 4 findings, hypotheses: supported/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux"
   ]
  },
  {
   "id": "act_1783717c",
   "timestampUtc": "2026-12-12T10:08:01.628Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PREDICT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW"
   ]
  },
  {
   "id": "act_7520ec10",
   "timestampUtc": "2026-12-12T10:08:01.628Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "SOL / USDC: trigger \"high-severity anomaly: volume_liquidity_ratio, fdv_liquidity_gap\" -> 4 findings, hypotheses: unresolved/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN"
   ]
  },
  {
   "id": "act_10701530",
   "timestampUtc": "2026-12-12T10:08:01.628Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "BEAT / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_12y22NrW"
   ]
  },
  {
   "id": "act_3b40ea39",
   "timestampUtc": "2026-12-12T10:08:01.628Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "QOGE / SOL: trigger \"high-severity anomaly: volume_liquidity_ratio\" -> 4 findings, hypotheses: contradicted/supported/supported.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_31vNW5aH"
   ]
  },
  {
   "id": "act_230d6bcb",
   "timestampUtc": "2026-12-12T10:08:01.631Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "ANT / USDC: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: contradicted/supported/unresolved.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S"
   ]
  },
  {
   "id": "act_d6c0ebad",
   "timestampUtc": "2026-12-12T10:08:01.631Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "investigation",
   "action": "investigation_completed",
   "detail": "PSOL / SOL: trigger \"Risk Gate decision AVOID requires documented investigation\" -> 4 findings, hypotheses: supported/supported/contradicted.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "inv_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6"
   ]
  },
  {
   "id": "act_9c333667",
   "timestampUtc": "2026-12-12T10:08:01.635Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "paper",
   "action": "paper_evaluated",
   "detail": "15 earlier paper decisions evaluated against current prices (with estimated fees/slippage): QRL / SOL:losing_sim, 2026 / SOL:losing_sim, QRL / SOL:losing_sim, SOL / USDC:inconclusive, PREDICT / SOL:losing_sim, SOL / USDC:losing_sim, BEAT / SOL:profitable_sim, QOGE / SOL:losing_sim, ZEC / SOL:inconclusive, ANT / USDC:missed_gain, PSOL / SOL:missed_gain, CALYPSO / ANT:losing_sim, DOOD / USDC:inconclusive, JOB / SOL:profitable_sim, FRONTIER / SOL:profitable_sim.",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "paper_cycle_2026-12-12T10-07-36-325Z_5hDQW86U",
    "paper_cycle_2026-12-12T10-07-36-325Z_662qnLAD",
    "paper_cycle_2026-12-12T10-07-36-325Z_5zA7M7ux",
    "paper_cycle_2026-12-12T10-07-36-325Z_Czfq3xZZ",
    "paper_cycle_2026-12-12T10-07-36-325Z_4P1nKjnW",
    "paper_cycle_2026-12-12T10-07-36-325Z_8sKQHfjN",
    "paper_cycle_2026-12-12T10-07-36-325Z_12y22NrW",
    "paper_cycle_2026-12-12T10-07-36-325Z_31vNW5aH",
    "paper_cycle_2026-12-12T10-07-36-325Z_2TAgfogn",
    "paper_cycle_2026-12-12T10-07-36-325Z_FJs4LN9S",
    "paper_cycle_2026-12-12T10-07-36-325Z_3XLkRVg6",
    "paper_cycle_2026-12-12T10-07-36-325Z_5enUU5Q6",
    "paper_cycle_2026-12-12T10-07-36-325Z_5KXE8RMF",
    "paper_cycle_2026-12-12T10-07-36-325Z_HAUVBmNt",
    "paper_cycle_2026-12-12T10-07-36-325Z_FCiJLAZd"
   ]
  },
  {
   "id": "act_47f0f82c",
   "timestampUtc": "2026-12-12T10:08:01.641Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "paper",
   "action": "paper_decisions_recorded",
   "detail": "15 paper decisions recorded ($100 hypothetical notional each; no funds moved).",
   "status": "ok",
   "durationMs": null,
   "refs": [
    "paper_cycle_2026-12-12T10-07-55-150Z_5hDQW86U",
    "paper_cycle_2026-12-12T10-07-55-150Z_662qnLAD",
    "paper_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux",
    "paper_cycle_2026-12-12T10-07-55-150Z_Czfq3xZZ",
    "paper_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW",
    "paper_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN",
    "paper_cycle_2026-12-12T10-07-55-150Z_12y22NrW",
    "paper_cycle_2026-12-12T10-07-55-150Z_31vNW5aH",
    "paper_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S",
    "paper_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6",
    "paper_cycle_2026-12-12T10-07-55-150Z_5enUU5Q6",
    "paper_cycle_2026-12-12T10-07-55-150Z_5KXE8RMF",
    "paper_cycle_2026-12-12T10-07-55-150Z_HAUVBmNt",
    "paper_cycle_2026-12-12T10-07-55-150Z_FCiJLAZd",
    "paper_cycle_2026-12-12T10-07-55-150Z_HdngvFTY"
   ]
  },
  {
   "id": "act_2ff369ba",
   "timestampUtc": "2026-12-12T10:08:01.658Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "alerts",
   "action": "alerts_emitted",
   "detail": "13 alerts emitted (11 high severity).",
   "status": "warn",
   "durationMs": null,
   "refs": [
    "alert_cycle_2026-12-12T10-07-55-150Z_5hDQW86U_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_5hDQW86U_young_pool",
    "alert_cycle_2026-12-12T10-07-55-150Z_662qnLAD_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_662qnLAD_young_pool",
    "alert_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_5zA7M7ux_young_pool",
    "alert_cycle_2026-12-12T10-07-55-150Z_4P1nKjnW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_8sKQHfjN_fdv_liquidity_gap",
    "alert_cycle_2026-12-12T10-07-55-150Z_12y22NrW_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_31vNW5aH_volume_liquidity_ratio",
    "alert_cycle_2026-12-12T10-07-55-150Z_FJs4LN9S_avoid",
    "alert_cycle_2026-12-12T10-07-55-150Z_3XLkRVg6_avoid"
   ]
  },
  {
   "id": "act_33369912",
   "timestampUtc": "2026-12-12T10:08:01.729Z",
   "cycleId": "cycle_2026-12-12T10-07-55-150Z",
   "phase": "cycle",
   "action": "cycle_completed",
   "detail": "Cycle finished in 6579ms: 59 pools, 15 briefs, 9 investigations, 13 alerts, 0 errors.",
   "status": "ok",
   "durationMs": null,
   "refs": []
  }
 ]
}
