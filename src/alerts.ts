import { appendFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Alert, Brief } from "./types.js";

/** Alerts are derived only from briefs: high-severity anomalies, AVOID
 *  decisions, and sharp moves. Persisted as JSONL + returned per cycle. */
export function alertsFromBriefs(briefs: Brief[]): Alert[] {
  const out: Alert[] = [];
  for (const b of briefs) {
    for (const a of b.risk.anomalies) {
      if (a.severity === "high") {
        out.push({
          id: `alert_${b.cycleId}_${b.pool.poolAddress.slice(0, 8)}_${a.kind}`,
          cycleId: b.cycleId,
          timestampUtc: new Date().toISOString(),
          poolAddress: b.pool.poolAddress,
          poolName: b.pool.name,
          kind: a.kind,
          severity: a.severity,
          message: a.explanation,
          decision: b.decision,
          riskScore: b.risk.riskScore,
        });
      }
    }
    if (b.decision === "AVOID" && !b.risk.anomalies.some((a) => a.severity === "high")) {
      out.push({
        id: `alert_${b.cycleId}_${b.pool.poolAddress.slice(0, 8)}_avoid`,
        cycleId: b.cycleId,
        timestampUtc: new Date().toISOString(),
        poolAddress: b.pool.poolAddress,
        poolName: b.pool.name,
        kind: "risk_gate_avoid",
        severity: "warn",
        message: `Risk Gate scored ${b.risk.riskScore}/100 (${b.risk.riskBand}) — paper decision AVOID. See brief ${b.id} for rule-by-rule reasons.`,
        decision: b.decision,
        riskScore: b.risk.riskScore,
      });
    }
  }
  return out;
}

export class AlertStore {
  private file: string;
  constructor(dir: string) {
    this.file = join(dir, "alerts.jsonl");
  }
  async append(alerts: Alert[]): Promise<void> {
    if (!alerts.length) return;
    await mkdir(join(this.file, ".."), { recursive: true });
    await appendFile(this.file, alerts.map((a) => JSON.stringify(a)).join("\n") + "\n", "utf8");
  }
  async all(): Promise<Alert[]> {
    if (!existsSync(this.file)) return [];
    const text = await readFile(this.file, "utf8");
    return text.split("\n").filter(Boolean).flatMap((l) => {
      try { return [JSON.parse(l) as Alert]; } catch { return []; }
    });
  }
}
