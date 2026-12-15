import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { CoinGeckoMcpClient, RestFallbackClient, extractPools, normalizeTokenInfo } from "./coingecko.js";
import { EvidenceLedger } from "./ledger.js";
import { assessRisk } from "./riskGate.js";
import { buildBrief } from "./decisions.js";
import { AlertStore, alertsFromBriefs } from "./alerts.js";
import { ActivityMonitor } from "./activity.js";
import { PaperLab } from "./paperLab.js";
import { investigate, investigationTrigger } from "./investigation.js";
import type { CycleResult, Investigation, PoolSnapshot, TokenInfo } from "./types.js";

export interface ScannerDeps {
  ledger: EvidenceLedger;
  alerts: AlertStore;
  evidenceDir: string;
  maxBriefs?: number;
  activity?: ActivityMonitor;
  paperLab?: PaperLab;
  /** Override MCP endpoint (used by forced-failure recovery tests). */
  mcpUrl?: string;
}

/**
 * One autonomous investigation cycle:
 * discover (trending + top + new Solana pools) -> record raw snapshots in
 * the Evidence Ledger -> enrich token info -> Risk Gate + Fingerprint +
 * Confidence -> paper decision -> anomaly-triggered autonomous
 * investigations -> Paper Lab evaluation of earlier decisions + new paper
 * records -> alerts. Every step is written to the Activity Monitor.
 * MCP first; REST fallback if MCP fails.
 */
export async function runCycle(deps: ScannerDeps): Promise<CycleResult> {
  const startedAtUtc = new Date().toISOString();
  const cycleId = `cycle_${startedAtUtc.replace(/[:.]/g, "-")}`;
  const errors: string[] = [];
  const ledgerEntryIds: string[] = [];
  const activity = deps.activity ?? new ActivityMonitor(join(deps.evidenceDir, "..", "data"));
  if (!deps.activity) await activity.init();
  const paperLab = deps.paperLab ?? new PaperLab(join(deps.evidenceDir, "..", "data"));
  if (!deps.paperLab) await paperLab.init();
  const log = (phase: Parameters<ActivityMonitor["log"]>[0]["phase"], action: string, detail: string, status: "ok" | "warn" | "error" = "ok", refs: string[] = [], durationMs: number | null = null) =>
    activity.log({ cycleId, phase, action, detail, status, refs, durationMs });

  await log("cycle", "cycle_started", `Autonomous scan started at ${startedAtUtc}; network=solana; paper-only.`);

  let transport = "coingecko-mcp-keyless";
  let raw: { trending: unknown; top: unknown; fresh: unknown } | null = null;
  let fetchInfos: (addrs: string[]) => Promise<Record<string, unknown>>;

  const mcp = new CoinGeckoMcpClient(deps.mcpUrl);
  const fetchStart = Date.now();
  try {
    raw = await mcp.fetchSolanaPools();
    fetchInfos = (a) => mcp.fetchTokenInfos(a);
    await log("discovery", "pools_fetched", "Trending (1h), top-volume and new Solana pools fetched via CoinGecko MCP keyless (single execute call).", "ok", [], Date.now() - fetchStart);
    if (mcp.retryLog.length) {
      await log("discovery", "api_recovered_after_retry", `MCP recovered after ${mcp.retryLog.length} transient failure(s) with exponential backoff: ${mcp.retryLog.map((r) => `attempt ${r.attempt} (${r.error.slice(0, 80)}) waited ${r.delayMs}ms`).join("; ")}.`, "warn");
    }
  } catch (e) {
    errors.push(`MCP failed after retries, falling back to REST: ${String(e).slice(0, 300)}`);
    await log("error", "mcp_failed_fallback_rest", `MCP fetch failed after ${mcp.retryLog.length} retr${mcp.retryLog.length === 1 ? "y" : "ies"} (${String(e).slice(0, 160)}); REST fallback engaged.`, "warn", [], Date.now() - fetchStart);
    const rest = new RestFallbackClient();
    transport = rest.transport;
    raw = await rest.fetchSolanaPools();
    fetchInfos = (a) => rest.fetchTokenInfos(a);
    await log("discovery", "pools_fetched", `Pools fetched via REST fallback (${transport})${rest.retryLog.length ? ` after ${rest.retryLog.length} REST retr${rest.retryLog.length === 1 ? "y" : "ies"}` : ""}.`);
  }

  const methodology =
    "CoinGecko onchain Solana pools: trending_pools(duration=1h), pools(sort=h24_volume_usd_desc), new_pools; include=base_token,quote_token,dex. Raw payloads hashed SHA-256 over canonical JSON.";
  const poolsByAddr = new Map<string, PoolSnapshot>();
  const sources: Array<[keyof typeof raw, PoolSnapshot["source"], string]> = [
    ["trending", "trending", "GET /onchain/networks/solana/trending_pools?duration=1h"],
    ["top", "top", "GET /onchain/networks/solana/pools?sort=h24_volume_usd_desc"],
    ["fresh", "new", "GET /onchain/networks/solana/new_pools"],
  ];
  for (const [key, source, endpoint] of sources) {
    const entry = await deps.ledger.record({
      cycleId, endpoint, transport: transport as never, methodology, payload: raw[key],
    });
    ledgerEntryIds.push(entry.id);
    const extracted = extractPools(raw[key], source);
    for (const p of extracted) {
      if (!poolsByAddr.has(p.poolAddress)) poolsByAddr.set(p.poolAddress, p);
    }
    await log("evidence", "snapshot_recorded", `${endpoint} -> ${extracted.length} pools; SHA-256 ${entry.sha256.slice(0, 12)}… (${entry.payloadBytes} bytes).`, "ok", [entry.id]);
  }

  const pools = [...poolsByAddr.values()].sort((a, b) => (b.volumeUsd.h1 ?? 0) - (a.volumeUsd.h1 ?? 0));
  const selected = pools.slice(0, deps.maxBriefs ?? 15);
  await log("discovery", "pools_selected", `${pools.length} unique pools scanned; top ${selected.length} by 1h volume selected for full analysis.`);

  // Token-info enrichment for the selected pools' base tokens.
  const baseAddrs = [...new Set(selected.map((p) => p.baseTokenAddress).filter((a): a is string => !!a))];
  let infos: Record<string, TokenInfo> = {};
  try {
    const t0 = Date.now();
    const rawInfos = await fetchInfos(baseAddrs);
    const entry = await deps.ledger.record({
      cycleId,
      endpoint: "GET /onchain/networks/solana/tokens/{address}/info",
      transport: transport as never,
      methodology: "Token info enrichment (GT score, authorities, holders) for base tokens of selected pools.",
      payload: rawInfos,
    });
    ledgerEntryIds.push(entry.id);
    infos = Object.fromEntries(baseAddrs.map((a) => [a, normalizeTokenInfo(a, rawInfos[a])]));
    const known = Object.values(infos).filter((i) => i.rawAvailable).length;
    await log("enrichment", "token_info_enriched", `Token info for ${known}/${baseAddrs.length} base tokens (GT score, authorities, holders).`, known ? "ok" : "warn", [entry.id], Date.now() - t0);
  } catch (e) {
    errors.push(`Token info enrichment failed: ${String(e).slice(0, 300)}`);
    await log("error", "token_info_failed", `Token info enrichment failed: ${String(e).slice(0, 160)}`, "error");
  }

  const briefs = selected.map((pool) => {
    const info = pool.baseTokenAddress ? infos[pool.baseTokenAddress] ?? null : null;
    const risk = assessRisk(pool, info);
    return buildBrief({ cycleId, pool, info, risk, ledgerRefs: ledgerEntryIds });
  });
  const counts = { INVESTIGATE: 0, WATCH: 0, AVOID: 0 } as Record<string, number>;
  for (const b of briefs) counts[b.decision]++;
  await log("risk", "risk_assessed", `Risk Gate + Fingerprint + Confidence computed for ${briefs.length} pools. Decisions: ${JSON.stringify(counts)}. Refused conclusions: ${briefs.filter((b) => b.confidence.conclusionsRefused).length}.`);

  // Autonomous investigations for triggered briefs.
  const investigations: Investigation[] = [];
  for (const brief of briefs) {
    const trigger = investigationTrigger(brief);
    if (!trigger) continue;
    const inv = investigate(brief, pools);
    brief.investigation = inv;
    investigations.push(inv);
    await log("investigation", "investigation_completed", `${brief.pool.name}: trigger "${trigger}" -> ${inv.findings.length} findings, hypotheses: ${inv.hypotheses.map((h) => h.verdict).join("/")}.`, inv.status === "completed" ? "ok" : "warn", [inv.id]);
  }
  if (!investigations.length) await log("investigation", "no_investigation_triggered", "No brief met the investigation trigger this cycle.");

  // Paper Lab: evaluate earlier open decisions against this cycle's pools,
  // then record this cycle's paper decisions.
  const paperEvaluations = await paperLab.evaluateOpen(poolsByAddr, cycleId);
  if (paperEvaluations.length) {
    await log("paper", "paper_evaluated", `${paperEvaluations.length} earlier paper decisions evaluated against current prices (with estimated fees/slippage): ${paperEvaluations.map((p) => `${p.poolName}:${p.evaluation?.outcome}`).join(", ")}.`, "ok", paperEvaluations.map((p) => p.id));
  }
  const paperDecisions = [];
  for (const brief of briefs) {
    const pd = await paperLab.recordFromBrief(brief);
    brief.paperDecisionId = pd.id;
    paperDecisions.push(pd);
  }
  await log("paper", "paper_decisions_recorded", `${paperDecisions.length} paper decisions recorded ($100 hypothetical notional each; no funds moved).`, "ok", paperDecisions.map((p) => p.id));

  const alerts = alertsFromBriefs(briefs);
  await deps.alerts.append(alerts);
  await log("alerts", "alerts_emitted", `${alerts.length} alerts emitted (${alerts.filter((a) => a.severity === "high").length} high severity).`, alerts.length ? "warn" : "ok", alerts.map((a) => a.id));

  const result: CycleResult = {
    cycleId,
    startedAtUtc,
    finishedAtUtc: new Date().toISOString(),
    transport,
    poolsScanned: pools.length,
    briefs,
    investigations,
    paperDecisions,
    paperEvaluations,
    paperSummary: paperLab.summary(),
    activity: activity.byCycle(cycleId),
    alerts,
    ledgerEntryIds,
    errors,
  };
  await log("cycle", "cycle_completed", `Cycle finished in ${Date.now() - Date.parse(startedAtUtc)}ms: ${pools.length} pools, ${briefs.length} briefs, ${investigations.length} investigations, ${alerts.length} alerts, ${errors.length} errors.`);
  result.activity = activity.byCycle(cycleId);

  await mkdir(deps.evidenceDir, { recursive: true });
  await writeFile(join(deps.evidenceDir, `${cycleId}.json`), JSON.stringify(result, null, 2), "utf8");
  return result;
}
