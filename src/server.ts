import { createServer, type Server } from "node:http";
import type { EvidenceLedger } from "./ledger.js";
import type { AlertStore } from "./alerts.js";
import type { ActivityMonitor } from "./activity.js";
import type { PaperLab } from "./paperLab.js";
import type { Brief, CycleResult } from "./types.js";

export interface AppState {
  lastCycle: CycleResult | null;
}

export interface ServerDeps {
  ledger: EvidenceLedger;
  alerts: AlertStore;
  activity?: ActivityMonitor;
  paperLab?: PaperLab;
}

/** 4-point derived price-index spark from real window changes (h24->m5). */
function sparkFromWindows(b: Brief): number[] {
  const p = b.pool.priceChangePct;
  const pts: number[] = [];
  let idx = 100;
  pts.push(idx);
  for (const chg of [p.h24, p.h6, p.h1, p.m5]) {
    if (chg !== null) idx = idx * (1 + chg / 100);
    pts.push(Number(idx.toFixed(3)));
  }
  return pts;
}

function dashboardPool(b: Brief) {
  const p = b.pool;
  return {
    id: p.poolAddress,
    pair: p.name,
    token: p.name.split("/")[0]?.trim() ?? p.name,
    dex: p.dex ?? "unknown",
    priceUsd: p.baseTokenPriceUsd ?? 0,
    liquidityUsd: p.reserveUsd ?? 0,
    volume1hUsd: p.volumeUsd.h1 ?? 0,
    volume24hUsd: p.volumeUsd.h24 ?? 0,
    change1hPct: p.priceChangePct.h1 ?? 0,
    change24hPct: p.priceChangePct.h24 ?? 0,
    txns1h: (p.transactionsH1.buys ?? 0) + (p.transactionsH1.sells ?? 0),
    holders: b.tokenInfo?.holdersCount ?? null,
    top10Pct: b.tokenInfo?.topHoldersPct ?? null,
    spark: sparkFromWindows(b),
    decision: b.confidence.conclusionsRefused ? "INSUFFICIENT_EVIDENCE" : b.decision,
    riskScore: b.risk.riskScore,
    anomaly: b.risk.anomalies[0]?.explanation,
    source: "coingecko-mcp",
    fingerprint: b.fingerprint,
    confidence: b.confidence,
  };
}

const ALLOWED_ORIGINS = new Set(
  (process.env.CORS_ORIGINS ?? "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173")
    .split(",").map((o) => o.trim()).filter(Boolean),
);

/** Simple per-IP token bucket: generous for a local dashboard, stops floods. */
const RATE_CAPACITY = 600;
const RATE_REFILL_PER_MS = RATE_CAPACITY / 60_000;
const buckets = new Map<string, { tokens: number; last: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const b = buckets.get(ip) ?? { tokens: RATE_CAPACITY, last: now };
  b.tokens = Math.min(RATE_CAPACITY, b.tokens + (now - b.last) * RATE_REFILL_PER_MS);
  b.last = now;
  buckets.set(ip, b);
  if (b.tokens < 1) return true;
  b.tokens -= 1;
  return false;
}

export function createAppServer(state: AppState, deps: ServerDeps): Server {
  const { ledger, alerts, activity, paperLab } = deps;
  const json = (req: import("node:http").IncomingMessage, res: import("node:http").ServerResponse, code: number, body: unknown) => {
    const origin = req.headers.origin;
    const headers: Record<string, string> = {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    };
    if (origin && ALLOWED_ORIGINS.has(origin)) {
      headers["Access-Control-Allow-Origin"] = origin;
      headers["Vary"] = "Origin";
    }
    res.writeHead(code, headers);
    res.end(req.method === "HEAD" ? undefined : JSON.stringify(body, null, 2));
  };
  return createServer(async (req, res) => {
    const briefs = state.lastCycle?.briefs ?? [];
    try {
      if (rateLimited(req.socket.remoteAddress ?? "unknown")) {
        return json(req, res, 429, { error: "rate limit exceeded" });
      }
      if (req.method === "OPTIONS") {
        const origin = req.headers.origin;
        const headers: Record<string, string> = { "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "600" };
        if (origin && ALLOWED_ORIGINS.has(origin)) { headers["Access-Control-Allow-Origin"] = origin; headers["Vary"] = "Origin"; }
        res.writeHead(204, headers);
        return res.end();
      }
      if (req.method !== "GET" && req.method !== "HEAD") {
        return json(req, res, 405, { error: "method not allowed" });
      }
      const url = new URL(req.url ?? "/", "http://localhost");
      if (url.pathname === "/api/health") {
        return json(req, res, 200, { ok: true, service: "orion-deepsignal", lastCycleId: state.lastCycle?.cycleId ?? null, paperOnly: true });
      }
      if (url.pathname === "/api/pools") {
        const rich = briefs.map((b) => ({ pool: b.pool, riskScore: b.risk.riskScore, riskBand: b.risk.riskBand, decision: b.decision, fingerprint: b.fingerprint, confidence: b.confidence }));
        return json(req, res, 200, {
          cycleId: state.lastCycle?.cycleId ?? null,
          count: rich.length,
          data: briefs.map(dashboardPool),
          pools: rich,
          attribution: "Market data: CoinGecko onchain (Solana). Scores: DeepSignal methodology. spark = derived index from real h24/h6/h1/m5 window changes.",
        });
      }
      if (url.pathname === "/api/briefs") {
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, data: briefs, briefs });
      }
      if (url.pathname.startsWith("/api/briefs/")) {
        let id: string;
        try {
          id = decodeURIComponent(url.pathname.slice("/api/briefs/".length));
        } catch {
          return json(req, res, 400, { error: "malformed brief id" });
        }
        const brief = briefs.find((b) => b.id === id);
        return brief ? json(req, res, 200, brief) : json(req, res, 404, { error: "brief not found" });
      }
      if (url.pathname === "/api/fingerprints") {
        const data = briefs.map((b) => b.fingerprint);
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, count: data.length, data });
      }
      if (url.pathname === "/api/confidence") {
        const data = briefs.map((b) => ({ poolAddress: b.pool.poolAddress, poolName: b.pool.name, decision: b.decision, ...b.confidence }));
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, count: data.length, data });
      }
      if (url.pathname === "/api/investigations") {
        const data = state.lastCycle?.investigations ?? [];
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, count: data.length, data });
      }
      if (url.pathname === "/api/decisions") {
        const data = briefs.map((b) => ({
          id: b.id,
          time: b.timestampUtc,
          pair: b.pool.name,
          decision: b.confidence.conclusionsRefused ? "INSUFFICIENT_EVIDENCE" : b.decision,
          reason: b.risk.rules.filter((r) => r.status === "FAIL" || r.status === "WARN").map((r) => r.reason).slice(0, 2).join(" ") || "All measured gates within bounds.",
          evidenceId: b.ledgerRefs[0] ?? "",
          confidence: b.confidence.band,
          confidenceScore: b.confidence.score,
          riskScore: b.risk.riskScore,
          fingerprintSignature: b.fingerprint.signature,
        }));
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, count: data.length, data });
      }
      if (url.pathname === "/api/paper") {
        const records = paperLab ? paperLab.all() : [];
        return json(req, res, 200, {
          cycleId: state.lastCycle?.cycleId ?? null,
          summary: paperLab ? paperLab.summary() : state.lastCycle?.paperSummary ?? null,
          count: records.length,
          data: records,
        });
      }
      if (url.pathname === "/api/activity") {
        const data = activity ? activity.all(300) : state.lastCycle?.activity ?? [];
        return json(req, res, 200, { cycleId: state.lastCycle?.cycleId ?? null, count: data.length, data });
      }
      if (url.pathname === "/api/alerts") {
        const all = await alerts.all();
        const data = all.slice(-100).map((a) => ({ ...a, time: a.timestampUtc, level: a.severity === "high" ? "risk" : a.severity === "warn" ? "watch" : "info", text: a.message }));
        return json(req, res, 200, { count: all.length, data, alerts: data });
      }
      if (url.pathname === "/api/evidence" || url.pathname === "/api/ledger") {
        const entries = ledger.all().map((e) => ({
          id: e.id,
          label: e.endpoint,
          endpoint: e.endpoint,
          timestamp: e.timestampUtc,
          sha256: e.sha256,
          methodology: e.methodology,
          verified: ledger.verify(e),
          cycleId: e.cycleId,
          transport: e.transport,
          payloadBytes: e.payloadBytes,
        }));
        return json(req, res, 200, { count: entries.length, data: entries, entries });
      }
      if (url.pathname === "/api/cycle") {
        return json(req, res, 200, state.lastCycle ? { ...state.lastCycle, briefs: state.lastCycle.briefs.length } : { cycleId: null });
      }
      return json(req, res, 404, {
        error: "not found",
        routes: ["/api/health", "/api/pools", "/api/briefs", "/api/briefs/:id", "/api/fingerprints", "/api/confidence", "/api/investigations", "/api/decisions", "/api/paper", "/api/activity", "/api/alerts", "/api/evidence", "/api/ledger", "/api/cycle"],
      });
    } catch (e) {
      console.error("request failed", e);
      return json(req, res, 500, { error: "internal error" });
    }
  });
}
