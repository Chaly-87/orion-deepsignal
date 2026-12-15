# ORION DeepSignal — Autonomous Solana Research Agent

**Powered by LumiaProAI.** Paper-only research agent for the CoinGecko × Superteam
"Long Tail" hackathon (AI Agents track). It discovers Solana pools, gates them
for risk with deterministic rules, fingerprints them across 8 dimensions,
scores its own confidence, investigates anomalies autonomously, and records
every claim against hashed evidence. **No funds are moved, no transactions are
signed, and nothing here is investment advice.**

## Demo

▶️ **Watch the demo (2:43, English narration):** [deepsignal-demo-narrado-en.mp4](docs/demo/deepsignal-demo-narrado-en.mp4)

<!-- YOUTUBE_URL_PLACEHOLDER: replace this line with the YouTube watch URL after upload -->

The demo shows one full autonomous cycle: discovery, risk gating, investigations, evidence and paper decisions — recorded from the real dashboard, not a mockup. Note: GitHub cannot preview MP4 files of this size inline; use the download button on the file page, or watch on YouTube once the link above is filled in.

| Radar | Risk map | Evidence |
|---|---|---|
| ![Radar](docs/demo/01-hero-radar.png) | ![Risk](docs/demo/03-risco.png) | ![Evidence](docs/demo/05-evidencias.png) |

## How CoinGecko API is used

- **Primary transport — CoinGecko MCP (keyless):** `https://mcp.api.coingecko.com/mcp`
  (Streamable HTTP JSON-RPC: `initialize` → `notifications/initialized` →
  `tools/call execute`). One `execute` call runs TypeScript against the
  pre-authenticated CoinGecko SDK:
  - `client.onchain.networks.trendingPools.getNetwork('solana', {duration:'1h'})`
  - `client.onchain.networks.pools.get('solana', {sort:'h24_volume_usd_desc'})`
  - `client.onchain.networks.newPools.getNetwork('solana', …)`
  - `client.onchain.networks.tokens.info.get(address, {network:'solana'})` — GT
    Score, mint/freeze authority, holders and top-10 concentration.
- **REST fallback** (only if MCP fails): CoinGecko Pro REST
  (`pro-api.coingecko.com/api/v3/onchain`, key in backend `.env` only) when
  `COINGECKO_API_KEY` is set; otherwise the public GeckoTerminal REST API.
  The transport used is recorded in every Evidence Ledger entry.
- Market data attribution: **CoinGecko onchain (Solana)**. All scores,
  fingerprints, confidence values and decisions are DeepSignal's own
  deterministic methodology — declared as such in every output.

## How Solana is used

All market data is Solana onchain data (pools, tokens, DEXes) via CoinGecko's
onchain endpoints. The agent analyses Solana pool liquidity, volume, price
action, trader breadth and token authorities, and cross-checks the same token
across Solana DEXes. It never connects a wallet, never signs, never trades.

## The new functionality (built for this hackathon)

1. **Evidence Ledger** — every raw API payload is stored with endpoint,
   timestamp, methodology and a SHA-256 hash over canonical JSON; hashes are
   re-verifiable (`verified` flag in `/api/evidence`).
2. **Risk Gate** — 7 deterministic rules (liquidity, churn, volatility, age,
   sell pressure, authorities, GT/holders) with explicit thresholds and
   PASS/WARN/FAIL/UNKNOWN. Missing evidence is UNKNOWN, never "safe".
3. **Risk Fingerprint** — 8-dimension risk vector per pool (liquidity, churn,
   volatility, age, concentration, sell pressure, authority, FDV gap) with raw
   metrics, a compact signature (e.g. `L33-C100-V49-A94-X100-S06-U00-F00`) and
   a distance function to compare tokens.
4. **Confidence Engine** — 0–100 self-confidence from evidence completeness,
   core fields, token enrichment, ledger backing and cross-window
   consistency. Below threshold, conclusions are **refused** and the brief
   says "insufficient evidence" with the missing data listed.
5. **Autonomous Investigation** — anomalies trigger crossed hypothesis
   testing: volume acceleration across windows, trader breadth vs trade
   count, price/volume divergence, cross-pool price consistency. Hypotheses
   end *supported / contradicted / unresolved* — unresolved is explicit.
6. **Paper Trading Laboratory** — every decision is recorded as a simulated
   paper position ($100 hypothetical notional) and evaluated next cycle with
   estimated swap fees (0.25% ×2) and constant-product slippage. AVOID
   decisions are scored on avoided loss. Paper results are not real
   performance.
7. **Agent Activity Monitor** — every real agent action (fetch, hash,
   enrich, assess, investigate, evaluate, alert) is a structured,
   timestamped event served at `/api/activity`.

## Run it

```bash
npm install
npm test          # 33 tests (node:test via tsx)
npm run cycle     # one autonomous cycle -> evidence/cycle_*.json
npm start         # API on http://localhost:8790 + scan every 5 min

# Dashboard (separate terminal)
cd dashboard
npm install
npm run build     # production build in dashboard/dist
npm run preview   # serve the dashboard (auto-detects the API on :8790;
                  # falls back to a real cycle snapshot when offline)
```

No API key is required (keyless MCP). Copy `.env.example` to `.env` to set
`PORT`, `SCAN_INTERVAL_MS`, or a future Analyst key (`COINGECKO_API_KEY`,
backend only — never commit it).

### API

| Route | Contents |
|---|---|
| `/api/health` | service status |
| `/api/pools` | pools + risk + fingerprint + confidence (dashboard-shaped `data`) |
| `/api/briefs`, `/api/briefs/:id` | full research briefs |
| `/api/fingerprints` | 8-dimension risk vectors |
| `/api/confidence` | confidence scores + missing data |
| `/api/investigations` | autonomous investigations |
| `/api/decisions` | decision records (dashboard-shaped) |
| `/api/paper` | Paper Lab records + summary |
| `/api/activity` | Agent Activity Monitor events |
| `/api/alerts` | alerts |
| `/api/evidence` (`/api/ledger`) | Evidence Ledger with verification |
| `/api/cycle` | last cycle summary |

## Honest limitations

- Pool aggregates cannot prove wash trading; the agent treats high
  volume/liquidity as an investigation signal, never as proof of fraud.
- OHLCV/trade-level and news cross-checks are listed as next actions, not
  claimed as done.
- Paper evaluations over short inter-cycle windows mostly measure costs;
  longer horizons are needed for meaningful paper statistics.
- Scores are heuristic and deterministic by design — auditable, not magic.
