import type { PoolSnapshot, TokenInfo } from "./types.js";

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === "") return null;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};
const str = (v: unknown): string | null => (typeof v === "string" && v ? v : null);

interface JsonApiPool {
  attributes?: Record<string, unknown>;
  relationships?: Record<string, { data?: { id?: string } }>;
}

function tokenAddrFromRel(relId: string | undefined): string | null {
  if (!relId) return null;
  const parts = relId.split("_");
  return parts.length > 1 ? parts.slice(1).join("_") : relId;
}

export function normalizePool(raw: JsonApiPool, source: PoolSnapshot["source"]): PoolSnapshot | null {
  const a = raw.attributes ?? {};
  const address = str(a.address);
  if (!address) return null;
  const vol = (a.volume_usd ?? {}) as Record<string, unknown>;
  const pc = (a.price_change_percentage ?? {}) as Record<string, unknown>;
  const tx = ((a.transactions ?? {}) as Record<string, unknown>).h1 as Record<string, unknown> | undefined;
  return {
    poolAddress: address,
    name: str(a.name) ?? address,
    baseTokenAddress: tokenAddrFromRel(raw.relationships?.base_token?.data?.id),
    quoteTokenAddress: tokenAddrFromRel(raw.relationships?.quote_token?.data?.id),
    dex: raw.relationships?.dex?.data?.id ?? null,
    baseTokenPriceUsd: num(a.base_token_price_usd),
    fdvUsd: num(a.fdv_usd),
    marketCapUsd: num(a.market_cap_usd),
    reserveUsd: num(a.reserve_in_usd),
    volumeUsd: { m5: num(vol.m5), h1: num(vol.h1), h6: num(vol.h6), h24: num(vol.h24) },
    priceChangePct: { m5: num(pc.m5), h1: num(pc.h1), h6: num(pc.h6), h24: num(pc.h24) },
    transactionsH1: {
      buys: num(tx?.buys),
      sells: num(tx?.sells),
      buyers: num(tx?.buyers),
      sellers: num(tx?.sellers),
      uniqueTraders: num(tx?.unique_traders),
    },
    poolCreatedAt: str(a.pool_created_at),
    source,
  };
}

export function normalizeTokenInfo(address: string, raw: unknown): TokenInfo {
  const base: TokenInfo = {
    address, name: null, symbol: null, gtScore: null,
    mintAuthority: null, freezeAuthority: null, authorityKnown: false,
    holdersCount: null, topHoldersPct: null, rawAvailable: false,
  };
  if (!raw || typeof raw !== "object") return base;
  const root = raw as Record<string, unknown>;
  if (root.error) return base;
  const data = (root.data ?? root) as Record<string, unknown>;
  const a = (data.attributes ?? data) as Record<string, unknown>;
  base.rawAvailable = true;
  base.name = str(a.name);
  base.symbol = str(a.symbol);
  base.gtScore = num(a.gt_score);
  // Authority fields appear under different names across surfaces; only mark
  // "known" when a field is actually present, so absence stays UNKNOWN.
  const hasMint = "mint_authority" in a || "mint_authority_address" in a;
  const hasFreeze = "freeze_authority" in a || "freeze_authority_address" in a;
  if (hasMint || hasFreeze) {
    base.authorityKnown = true;
    // CoinGecko reports "no" for revoked and "yes"/an address for active.
    const auth = (v: unknown): string | null => {
      const s = str(v);
      if (!s || s.toLowerCase() === "no" || s.toLowerCase() === "none") return null;
      return s.toLowerCase() === "yes" ? "active (address not disclosed)" : s;
    };
    base.mintAuthority = auth(a.mint_authority ?? a.mint_authority_address);
    base.freezeAuthority = auth(a.freeze_authority ?? a.freeze_authority_address);
  }
  const holders = (a.holders ?? {}) as Record<string, unknown>;
  base.holdersCount = num(holders.count ?? a.holders_count);
  const dist = (holders.distribution_percentage ?? {}) as Record<string, unknown>;
  base.topHoldersPct = num(dist.top_10 ?? holders.top_holders_percentage ?? holders.top_10_percentage);
  return base;
}

const MAX_RESPONSE_BYTES = 10 * 1024 * 1024;

async function fetchJson(url: string, init: RequestInit, timeoutMs = 45_000): Promise<{ status: number; text: string; sessionId: string | null }> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(url, { ...init, signal: ctl.signal });
    const declared = Number(r.headers.get("content-length") ?? 0);
    if (declared > MAX_RESPONSE_BYTES) throw new Error(`upstream response too large (${declared} bytes)`);
    let text: string;
    if (r.body) {
      const reader = r.body.getReader();
      const chunks: Uint8Array[] = [];
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_RESPONSE_BYTES) {
          await reader.cancel().catch(() => undefined);
          throw new Error(`upstream response exceeded ${MAX_RESPONSE_BYTES} bytes`);
        }
        chunks.push(value);
      }
      text = Buffer.concat(chunks).toString("utf8");
    } else {
      text = await r.text();
    }
    return { status: r.status, text, sessionId: r.headers.get("mcp-session-id") };
  } finally {
    clearTimeout(t);
  }
}

export interface RetryPolicy {
  attempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
}

export const DEFAULT_RETRY: RetryPolicy = { attempts: 3, baseDelayMs: 400, maxDelayMs: 4_000 };

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Exponential backoff with jitter. Retries only transient failures:
 * network errors/aborts and HTTP 429/5xx. Non-transient HTTP statuses
 * (e.g. 400/401/403) fail immediately — retrying them cannot help.
 * `onRetry` lets callers log each recovery attempt.
 */
export async function withRetry<T>(
  fn: (attempt: number) => Promise<T>,
  policy: RetryPolicy = DEFAULT_RETRY,
  onRetry?: (attempt: number, error: unknown, delayMs: number) => void,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= policy.attempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (e) {
      lastError = e;
      const retryable = (e as { retryable?: boolean })?.retryable !== false;
      if (!retryable || attempt === policy.attempts) throw e;
      const delay = Math.min(policy.maxDelayMs, policy.baseDelayMs * 2 ** (attempt - 1)) + Math.floor(Math.random() * 200);
      onRetry?.(attempt, e, delay);
      await sleep(delay);
    }
  }
  throw lastError;
}

function httpError(status: number, context: string, text: string): Error {
  const err = new Error(`${context} HTTP ${status}: ${text.slice(0, 200)}`) as Error & { retryable?: boolean };
  err.retryable = status === 429 || status >= 500;
  return err;
}

async function fetchJsonWithRetry(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  context: string,
  onRetry?: (attempt: number, error: unknown, delayMs: number) => void,
): Promise<{ status: number; text: string; sessionId: string | null }> {
  return withRetry(async () => {
    const res = await fetchJson(url, init, timeoutMs);
    if (res.status === 429 || res.status >= 500) throw httpError(res.status, context, res.text);
    return res;
  }, DEFAULT_RETRY, onRetry);
}

function parseMcpBody(text: string): Record<string, unknown> | null {
  const lines = text.split("\n").filter((l) => l.startsWith("data:"));
  for (const l of lines) {
    try {
      const j = JSON.parse(l.slice(5).trim()) as Record<string, unknown>;
      if (j.result || j.error) return j;
    } catch { /* keep scanning */ }
  }
  try {
    const j = JSON.parse(text) as Record<string, unknown>;
    if (j.result || j.error) return j;
  } catch { /* not json */ }
  return null;
}

export class CoinGeckoMcpClient {
  private sessionId: string | null = null;
  private seq = 0;
  /** Recovery events from the most recent calls (attempt, error, delay). */
  retryLog: Array<{ attempt: number; error: string; delayMs: number }> = [];
  constructor(private url = process.env.COINGECKO_MCP_URL ?? "https://mcp.api.coingecko.com/mcp") {}

  private async rpc(method: string, params: unknown, notification = false): Promise<Record<string, unknown> | null> {
    const payload: Record<string, unknown> = { jsonrpc: "2.0", method, params };
    if (!notification) payload.id = ++this.seq;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": "orion-deepsignal/0.1.0",
    };
    if (this.sessionId) headers["Mcp-Session-Id"] = this.sessionId;
    const { status, text, sessionId } = await fetchJsonWithRetry(this.url, { method: "POST", headers, body: JSON.stringify(payload) }, 45_000, "MCP", (attempt, error, delayMs) => {
      this.retryLog.push({ attempt, error: String(error).slice(0, 200), delayMs });
      // A failed attempt may have invalidated the session; force re-init next time.
      this.sessionId = null;
    });
    if (sessionId) this.sessionId = sessionId;
    if (notification) return null;
    if (status >= 400) throw new Error(`MCP HTTP ${status}: ${text.slice(0, 200)}`);
    const parsed = parseMcpBody(text);
    if (!parsed) throw new Error(`MCP unparseable response: ${text.slice(0, 200)}`);
    if (parsed.error) throw new Error(`MCP JSON-RPC error: ${JSON.stringify(parsed.error).slice(0, 300)}`);
    return parsed.result as Record<string, unknown>;
  }

  async connect(): Promise<void> {
    await this.rpc("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "orion-deepsignal", version: "0.1.0" },
    });
    await this.rpc("notifications/initialized", {}, true);
  }

  /** Run TypeScript against the pre-authenticated CoinGecko SDK in the MCP sandbox. */
  async execute(code: string, intent: string): Promise<unknown> {
    if (!this.sessionId) await this.connect();
    const result = await this.rpc("tools/call", { name: "execute", arguments: { code, intent } });
    const content = (result?.content ?? []) as Array<{ type?: string; text?: string }>;
    const textPart = content.find((c) => c.type === "text")?.text ?? "";
    if ((result as Record<string, unknown>)?.isError) throw new Error(`MCP execute error: ${textPart.slice(0, 400)}`);
    try {
      const parsed = JSON.parse(textPart) as Record<string, unknown>;
      return parsed.result ?? parsed;
    } catch {
      throw new Error(`MCP execute returned non-JSON: ${textPart.slice(0, 300)}`);
    }
  }

  async fetchSolanaPools(): Promise<{ trending: unknown; top: unknown; fresh: unknown }> {
    const code = `async function run(client) {
  const trending = await client.onchain.networks.trendingPools.getNetwork('solana', { duration: '1h', include: 'base_token,quote_token,dex' });
  const top = await client.onchain.networks.pools.get('solana', { sort: 'h24_volume_usd_desc', include: 'base_token,quote_token,dex' });
  const fresh = await client.onchain.networks.newPools.getNetwork('solana', { include: 'base_token,quote_token,dex' });
  return { trending, top, fresh };
}`;
    return (await this.execute(code, "DeepSignal scan: trending, top-volume and new Solana pools")) as { trending: unknown; top: unknown; fresh: unknown };
  }

  async fetchTokenInfos(addresses: string[]): Promise<Record<string, unknown>> {
    const list = JSON.stringify(addresses.slice(0, 12).filter((a) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a)));
    const code = `async function run(client) {
  const addrs: string[] = ${list};
  const infos: Record<string, unknown> = {};
  for (const addr of addrs) {
    try { infos[addr] = await client.onchain.networks.tokens.info.get(addr, { network: 'solana' }); }
    catch (e) { infos[addr] = { error: String(e) }; }
  }
  return infos;
}`;
    return (await this.execute(code, "DeepSignal token info enrichment for risk gate")) as Record<string, unknown>;
  }
}

/** REST fallback. CoinGecko Pro REST when a key is configured; otherwise the
 *  public GeckoTerminal REST API (same onchain dataset family, no key). */
export class RestFallbackClient {
  private apiKey = process.env.COINGECKO_API_KEY ?? "";
  transport: "coingecko-rest" | "geckoterminal-rest-public" = this.apiKey ? "coingecko-rest" : "geckoterminal-rest-public";

  private base(): string {
    return this.apiKey ? "https://pro-api.coingecko.com/api/v3/onchain" : "https://api.geckoterminal.com/api/v2";
  }
  private headers(): Record<string, string> {
    const h: Record<string, string> = { Accept: "application/json", "User-Agent": "orion-deepsignal/0.1.0" };
    if (this.apiKey) h["x-cg-pro-api-key"] = this.apiKey;
    return h;
  }
  retryLog: Array<{ attempt: number; error: string; delayMs: number }> = [];
  private async get(path: string): Promise<unknown> {
    const { status, text } = await fetchJsonWithRetry(`${this.base()}${path}`, { headers: this.headers() }, 30_000, "REST", (attempt, error, delayMs) => {
      this.retryLog.push({ attempt, error: String(error).slice(0, 200), delayMs });
    });
    if (status >= 400) throw httpError(status, `REST ${path}`, text);
    try {
      return JSON.parse(text) as unknown;
    } catch {
      throw new Error(`REST ${path}: upstream returned non-JSON (${text.slice(0, 120)})`);
    }
  }
  async fetchSolanaPools(): Promise<{ trending: unknown; top: unknown; fresh: unknown }> {
    const inc = "include=base_token,quote_token,dex";
    const [trending, top, fresh] = await Promise.all([
      this.get(`/networks/solana/trending_pools?duration=1h&${inc}`),
      this.get(`/networks/solana/pools?sort=h24_volume_usd_desc&${inc}`),
      this.get(`/networks/solana/new_pools?${inc}`),
    ]);
    return { trending, top, fresh };
  }
  async fetchTokenInfos(addresses: string[]): Promise<Record<string, unknown>> {
    const out: Record<string, unknown> = {};
    for (const addr of addresses.slice(0, 12)) {
      // Addresses come from upstream payloads; never let one alter the path.
      if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)) {
        out[addr] = { error: "invalid token address shape; request skipped" };
        continue;
      }
      try { out[addr] = await this.get(`/networks/solana/tokens/${encodeURIComponent(addr)}/info`); }
      catch (e) { out[addr] = { error: String(e) }; }
    }
    return out;
  }
}

export function extractPools(payload: unknown, source: PoolSnapshot["source"]): PoolSnapshot[] {
  const data = (payload as Record<string, unknown>)?.data;
  if (!Array.isArray(data)) return [];
  return data.map((p) => normalizePool(p as JsonApiPool, source)).filter((p): p is PoolSnapshot => p !== null);
}
