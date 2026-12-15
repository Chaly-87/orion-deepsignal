# ORION DeepSignal — Integração na VPS LumiaProAI

O produto foi desenhado para correr na VPS sem alterações de código: backend
Node ≥ 20 sem dependências de runtime além do próprio Node (zero pacotes npm em
produção), estado em ficheiros JSONL locais, API HTTP em localhost.

## Opção A — Docker (recomendada)

Ficheiros: `Dockerfile`, `docker-compose.yml`, `.dockerignore`.

```bash
# na VPS, dentro do checkout do repositório:
sudo mkdir -p /etc/deepsignal
sudo touch /etc/deepsignal/deepsignal.env   # vazio = keyless; ou COINGECKO_API_KEY=... (root-only)
sudo chmod 600 /etc/deepsignal/deepsignal.env
docker compose up -d --build
curl http://127.0.0.1:8790/api/health
```

- Imagem multi-stage, utilizador não-root, `read_only`, `cap_drop: ALL`,
  `no-new-privileges`, limites de memória/CPU, healthcheck em `/api/health`.
- Estado persistente em volumes nomeados (`deepsignal-data`, `deepsignal-evidence`):
  o Evidence Ledger e o Paper Lab sobrevivem a rebuilds e reinícios do contentor.
- Porta ligada só a `127.0.0.1`; exposição pública apenas via reverse proxy
  (Caddy/Nginx) com TLS e autenticação — a API não deve ficar aberta à internet.

## Opção B — systemd (sem Docker)

Ficheiro: `deploy/deepsignal.service` (hardening: `ProtectSystem=strict`,
`NoNewPrivileges`, `MemoryMax=512M`, escrita só em `/var/lib/deepsignal`).

```bash
npm ci && npm run build        # gera dist/index.js
sudo useradd --system deepsignal
sudo mkdir -p /opt/deepsignal /var/lib/deepsignal/{data,evidence} /etc/deepsignal
sudo cp -r dist package.json node_modules /opt/deepsignal/   # ou npm ci --omit=dev no destino
sudo cp deploy/deepsignal.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now deepsignal
```

## Configuração

| Variável | Default | Nota |
|---|---|---|
| `PORT` | 8790 | API HTTP |
| `SCAN_INTERVAL_MS` | 300000 | cadência dos ciclos autónomos |
| `DATA_DIR` | `./data` | ledger, paper lab, alertas, actividade |
| `EVIDENCE_DIR` | `./evidence` | JSON de cada ciclo |
| `COINGECKO_MCP_URL` | keyless oficial | endpoint MCP |
| `COINGECKO_API_KEY` | — | **opcional**; só em env file root-only, nunca no repo/imagem. Com chave, o fallback REST usa CoinGecko Pro. |

## Dashboard

Build estático (`dashboard/`, Vite): `npm run build` gera `dashboard/dist`, servível
por qualquer host estático ou pelo mesmo reverse proxy. Aponta para
`http://localhost:8790` por omissão — em produção, servir dashboard e API sob o
mesmo domínio via proxy (`/api` → :8790) ou ajustar `dashboard/src/lib/api.ts`.

## Operação e verificação

- Logs: `docker compose logs -f` ou `journalctl -u deepsignal -f`.
- Integridade do ledger a qualquer momento (também em cron):
  `node scripts/verify-ledger.mjs /app/data/ledger.jsonl` (exit ≠ 0 = alerta).
- Backup: copiar os volumes/directórios `data/` e `evidence/` — são JSONL/JSON
  append-only, seguros para snapshot a quente.
- Sem credenciais no repositório, na imagem ou neste documento. ATLAS Mainnet
  Hard Lock: nenhum código ou segredo ATLAS/ORION é necessário ou incluído.

## Estado de validação (12 dez 2026)

- Build compilado (`dist/index.js`) executado com sucesso em ciclo real.
- `docker-compose.yml` validado sintacticamente; **build da imagem Docker não foi
  executado neste ambiente** (Docker indisponível aqui) — validar na VPS antes de
  produção. O caminho systemd usa exactamente o mesmo `dist/index.js` provado.
