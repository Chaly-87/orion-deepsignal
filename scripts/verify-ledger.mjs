#!/usr/bin/env node
/**
 * verify-ledger.mjs — INDEPENDENT Evidence Ledger verifier for ORION DeepSignal.
 *
 * This script deliberately does NOT import any DeepSignal source code. It
 * re-implements canonical JSON + SHA-256 from scratch and validates every
 * ledger record's provenance fields, so a bug (or tampering) in the writer
 * cannot silently validate itself.
 *
 * IMPORTANT — scope of this verification:
 *   Cryptographic integrity proves the stored payload is bit-for-bit the
 *   payload that was hashed at record time. It does NOT prove the upstream
 *   data source told the truth. Integrity of the record != veracity of the
 *   origin. Origin veracity is addressed separately (cross-checks between
 *   endpoints/DEXes, methodology disclosure, "insufficient evidence" states).
 *
 * Usage:
 *   node scripts/verify-ledger.mjs [path-to-ledger.jsonl] [--json report.json]
 * Exit code 0 = all records valid; 1 = at least one failure; 2 = usage/IO error.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

/** Independent canonical JSON: explicit stack-free recursion, keys sorted. */
function canonicalize(value) {
  if (value === null) return "null";
  const t = typeof value;
  if (t === "number") {
    if (!Number.isFinite(value)) throw new Error("non-finite number in payload");
    return JSON.stringify(value);
  }
  if (t === "string" || t === "boolean") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(canonicalize).join(",") + "]";
  if (t === "object") {
    const keys = Object.keys(value).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonicalize(value[k])).join(",") + "}";
  }
  throw new Error(`unsupported type in payload: ${t}`);
}

const ALLOWED_TRANSPORTS = new Set([
  "coingecko-mcp-keyless",
  "coingecko-mcp",
  "coingecko-rest",
  "geckoterminal-rest-public",
]);

function checkRecord(rec, lineNo, seenIds) {
  const problems = [];
  const fail = (m) => problems.push(`line ${lineNo}: ${m}`);

  if (!rec || typeof rec !== "object" || Array.isArray(rec)) {
    fail("record is not a JSON object");
    return problems;
  }
  // Provenance fields: presence + shape.
  if (typeof rec.id !== "string" || !rec.id) fail("missing/invalid id");
  else if (seenIds.has(rec.id)) fail(`duplicate id ${rec.id}`);
  else seenIds.add(rec.id);

  if (typeof rec.cycleId !== "string" || !/^cycle_/.test(rec.cycleId)) fail("missing/invalid cycleId");

  if (typeof rec.endpoint !== "string" || rec.endpoint.trim().length < 4) fail("missing/invalid endpoint (origin)");
  else if (!/^(GET|POST)\s+\//.test(rec.endpoint)) fail(`endpoint does not look like 'METHOD /path': ${rec.endpoint}`);

  if (typeof rec.transport !== "string" || !ALLOWED_TRANSPORTS.has(rec.transport)) {
    fail(`transport not in allowlist: ${JSON.stringify(rec.transport)}`);
  }

  if (typeof rec.methodology !== "string" || rec.methodology.trim().length < 20) {
    fail("methodology missing or too short to be auditable");
  }

  // Timestamp: ISO-8601 UTC, parseable, not in the future (5 min clock tolerance).
  const ts = Date.parse(rec.timestampUtc ?? "");
  if (typeof rec.timestampUtc !== "string" || Number.isNaN(ts)) fail("timestampUtc missing/unparseable");
  else {
    if (!/Z$/.test(rec.timestampUtc)) fail("timestampUtc is not UTC (no Z suffix)");
    if (ts > Date.now() + 5 * 60_000) fail(`timestampUtc is in the future: ${rec.timestampUtc}`);
    if (ts < Date.parse("2020-01-01T00:00:00Z")) fail(`timestampUtc implausibly old: ${rec.timestampUtc}`);
  }

  // Hash format + independent recomputation.
  if (typeof rec.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(rec.sha256)) {
    fail("sha256 missing or not 64 lowercase hex chars");
  } else if (!("payload" in rec)) {
    fail("payload missing — hash cannot be verified");
  } else {
    let canonical;
    try {
      canonical = canonicalize(rec.payload);
    } catch (e) {
      fail(`payload cannot be canonicalized: ${e.message}`);
      return problems;
    }
    const recomputed = createHash("sha256").update(canonical, "utf8").digest("hex");
    if (recomputed !== rec.sha256) {
      fail(`SHA-256 MISMATCH for ${rec.id}: stored ${rec.sha256.slice(0, 16)}… recomputed ${recomputed.slice(0, 16)}… (payload altered or writer bug)`);
    }
    const bytes = Buffer.byteLength(canonical, "utf8");
    if (rec.payloadBytes !== bytes) fail(`payloadBytes mismatch for ${rec.id}: stored ${rec.payloadBytes}, actual ${bytes}`);
  }
  return problems;
}

function main() {
  const args = process.argv.slice(2);
  const jsonIdx = args.indexOf("--json");
  const jsonOut = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
  const file = args.find((a) => !a.startsWith("--") && a !== jsonOut) ?? "data/ledger.jsonl";

  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch (e) {
    console.error(`verify-ledger: cannot read ${file}: ${e.message}`);
    process.exit(2);
  }

  const lines = text.split("\n").filter((l) => l.trim());
  const seenIds = new Set();
  const allProblems = [];
  const cycles = new Set();
  let parsed = 0;

  lines.forEach((line, i) => {
    let rec;
    try {
      rec = JSON.parse(line);
    } catch {
      allProblems.push(`line ${i + 1}: invalid JSON`);
      return;
    }
    parsed++;
    if (typeof rec?.cycleId === "string") cycles.add(rec.cycleId);
    allProblems.push(...checkRecord(rec, i + 1, seenIds));
  });

  const report = {
    verifier: "scripts/verify-ledger.mjs (independent; imports no DeepSignal code)",
    file,
    verifiedAtUtc: new Date().toISOString(),
    records: lines.length,
    parsed,
    cycles: [...cycles].sort(),
    valid: allProblems.length === 0,
    problems: allProblems,
    scopeNote:
      "SHA-256 integrity proves stored payloads match what was hashed at record time. It does NOT prove the upstream API data was truthful; origin veracity is a separate concern addressed by cross-checks and methodology disclosure.",
  };

  console.log(`Evidence Ledger verification — ${file}`);
  console.log(`  records: ${report.records}  cycles: ${cycles.size}  problems: ${allProblems.length}`);
  for (const p of allProblems) console.log(`  FAIL ${p}`);
  console.log(report.valid ? "  RESULT: VALID — all hashes and provenance fields check out." : "  RESULT: INVALID — see failures above.");
  console.log(`  Note: ${report.scopeNote}`);

  if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2), "utf8");
  process.exit(report.valid ? 0 : 1);
}

main();
