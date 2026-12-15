import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { LedgerEntry } from "./types.js";

export function sha256Hex(data: string): string {
  return createHash("sha256").update(data, "utf8").digest("hex");
}

/** Canonical JSON (sorted keys) so hashes are reproducible. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(",")}}`;
}

export class EvidenceLedger {
  private file: string;
  private entries: LedgerEntry[] = [];

  constructor(private dir: string) {
    this.file = join(dir, "ledger.jsonl");
  }

  async init(): Promise<void> {
    await mkdir(this.dir, { recursive: true });
    if (existsSync(this.file)) {
      const text = await readFile(this.file, "utf8");
      this.entries = text
        .split("\n")
        .filter(Boolean)
        .flatMap((l) => {
          try { return [JSON.parse(l) as LedgerEntry]; } catch { return []; }
        });
    }
  }

  async record(input: {
    cycleId: string;
    endpoint: string;
    transport: LedgerEntry["transport"];
    methodology: string;
    payload: unknown;
  }): Promise<LedgerEntry> {
    const canonical = canonicalJson(input.payload);
    const entry: LedgerEntry = {
      id: `led_${randomUUID().slice(0, 8)}`,
      cycleId: input.cycleId,
      timestampUtc: new Date().toISOString(),
      endpoint: input.endpoint,
      transport: input.transport,
      methodology: input.methodology,
      sha256: sha256Hex(canonical),
      payloadBytes: Buffer.byteLength(canonical, "utf8"),
      payload: input.payload,
    };
    this.entries.push(entry);
    await appendFile(this.file, `${JSON.stringify(entry)}\n`, "utf8");
    return entry;
  }

  /** Recompute the hash of a stored payload and compare — tamper evidence. */
  verify(entry: LedgerEntry): boolean {
    return sha256Hex(canonicalJson(entry.payload)) === entry.sha256;
  }

  all(): LedgerEntry[] {
    return [...this.entries];
  }

  byCycle(cycleId: string): LedgerEntry[] {
    return this.entries.filter((e) => e.cycleId === cycleId);
  }
}
