import { EvidenceLedger } from "./ledger.js";
import { AlertStore } from "./alerts.js";
import { ActivityMonitor } from "./activity.js";
import { PaperLab } from "./paperLab.js";
import { runCycle } from "./scanner.js";
import { createAppServer, type AppState } from "./server.js";

const DATA_DIR = process.env.DATA_DIR ?? "./data";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? "./evidence";
const PORT = Number(process.env.PORT ?? 8790);
const HOST = process.env.HOST ?? "127.0.0.1";
const SCAN_INTERVAL_MS = Number(process.env.SCAN_INTERVAL_MS ?? 300_000);

async function main(): Promise<void> {
  const ledger = new EvidenceLedger(DATA_DIR);
  await ledger.init();
  const alerts = new AlertStore(DATA_DIR);
  const activity = new ActivityMonitor(DATA_DIR);
  await activity.init();
  const paperLab = new PaperLab(DATA_DIR);
  await paperLab.init();
  const state: AppState = { lastCycle: null };

  const mode = process.argv[2] ?? "serve";
  const doCycle = async () => {
    const result = await runCycle({ ledger, alerts, evidenceDir: EVIDENCE_DIR, activity, paperLab });
    state.lastCycle = result;
    const counts = { INVESTIGATE: 0, WATCH: 0, AVOID: 0 } as Record<string, number>;
    for (const b of result.briefs) counts[b.decision]++;
    console.log(`[${result.cycleId}] transport=${result.transport} pools=${result.poolsScanned} briefs=${result.briefs.length} decisions=${JSON.stringify(counts)} investigations=${result.investigations.length} paperEval=${result.paperEvaluations.length} alerts=${result.alerts.length} errors=${result.errors.length}`);
    for (const b of result.briefs.slice(0, 5)) {
      console.log(`  ${b.pool.name} risk=${b.risk.riskScore} (${b.risk.riskBand}) conf=${b.confidence.score} fp=${b.fingerprint.signature} decision=${b.decision}${b.investigation ? " [investigated]" : ""}`);
    }
    return result;
  };

  if (mode === "cycle") {
    await doCycle();
    return;
  }

  // First cycle completes before the API opens, so the dashboard's first
  // probe already receives live pools instead of falling back. If the first
  // cycle fails (upstream outage), the API still opens with empty state so
  // the dashboard can fall back to its embedded snapshot; the interval
  // retries the cycle.
  try {
    await doCycle();
  } catch (e) {
    console.error("first cycle failed; API opens with empty state", e);
  }
  const server = createAppServer(state, { ledger, alerts, activity, paperLab });
  server.listen(PORT, HOST, () => console.log(`ORION DeepSignal API on http://${HOST}:${PORT} (paper-only; data: CoinGecko onchain Solana)`));
  setInterval(() => { doCycle().catch((e) => console.error("cycle failed", e)); }, SCAN_INTERVAL_MS);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
