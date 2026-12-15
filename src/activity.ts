import { appendFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import type { ActivityEvent } from "./types.js";

/**
 * Agent Activity Monitor: every real action the agent takes is logged as a
 * structured, timestamped event (JSONL on disk + in-memory ring for the
 * API/UI). Nothing is logged that did not happen.
 */
export class ActivityMonitor {
  private file: string;
  private events: ActivityEvent[] = [];

  constructor(dir: string) {
    this.file = join(dir, "activity.jsonl");
  }

  async init(): Promise<void> {
    await mkdir(dirname(this.file), { recursive: true });
    if (existsSync(this.file)) {
      const text = await readFile(this.file, "utf8");
      this.events = text.split("\n").filter(Boolean).flatMap((l) => {
        try { return [JSON.parse(l) as ActivityEvent]; } catch { return []; }
      });
    }
  }

  async log(input: Omit<ActivityEvent, "id" | "timestampUtc"> & { timestampUtc?: string }): Promise<ActivityEvent> {
    const event: ActivityEvent = {
      id: `act_${randomUUID().slice(0, 8)}`,
      timestampUtc: input.timestampUtc ?? new Date().toISOString(),
      cycleId: input.cycleId,
      phase: input.phase,
      action: input.action,
      detail: input.detail,
      status: input.status,
      durationMs: input.durationMs,
      refs: input.refs,
    };
    this.events.push(event);
    await appendFile(this.file, `${JSON.stringify(event)}\n`, "utf8");
    return event;
  }

  /** Time an async action and log it with its real duration. */
  async timed<T>(meta: { cycleId: string; phase: ActivityEvent["phase"]; action: string; detail: string; refs?: string[] }, fn: () => Promise<T>): Promise<T> {
    const start = Date.now();
    try {
      const out = await fn();
      await this.log({ ...meta, status: "ok", durationMs: Date.now() - start, refs: meta.refs ?? [] });
      return out;
    } catch (e) {
      await this.log({ ...meta, detail: `${meta.detail} — FAILED: ${String(e).slice(0, 200)}`, status: "error", durationMs: Date.now() - start, refs: meta.refs ?? [] });
      throw e;
    }
  }

  all(limit = 200): ActivityEvent[] {
    return this.events.slice(-limit);
  }

  byCycle(cycleId: string): ActivityEvent[] {
    return this.events.filter((e) => e.cycleId === cycleId);
  }
}
