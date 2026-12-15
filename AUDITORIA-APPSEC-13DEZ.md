# DeepSignal — Auditoria AppSec pré-submissão (13 dez 2026)

**Executor:** Muse (execução local sobre o código real; a fila ORION não tinha
acesso ao código — OBJ-5472800f53/OBJ-130a145265 sem conclusão demonstrada).
**Âmbito:** `src/` (backend Node/TS, API :8790), `dashboard/` (React/Vite),
`scripts/`, `Dockerfile`, `docker-compose.yml`, `deploy/deepsignal.service`.
**Método:** leitura integral do código + testes dinâmicos contra o servidor
local em execução (ciclos reais CoinGecko MCP keyless) + scans automatizados.
**Prazo:** aprovação final 15 dez 09:00; submissão 15 dez 23:59 (Lisboa).
**Custo:** 0 €. Nada publicado.

## Veredicto

**Sem findings Críticos nem Altos.** 3 Médios e 6 Baixos encontrados e
**corrigidos nesta auditoria**, com a suite completa verde após as correcções
(**33/33 testes**, typecheck limpo, builds backend+dashboard OK). Riscos
restantes são baixos e documentados abaixo. O pacote está apto, do ponto de
vista AppSec, para a aprovação final de 15 dez.

Nota de integridade: integridade criptográfica do Evidence Ledger prova que
os payloads armazenados são os que foram hasheados — **não** prova a
veracidade dos dados de origem CoinGecko. Essa distinção está declarada no
código, no verificador independente e na documentação, e mantém-se.

## 1. Segredos — LIMPO

- Scan por padrões (chaves API, tokens, private keys, JWT, `CG-`, `sk-`,
  `ghp_`, `AKIA`, passwords) sobre todo o código-fonte, configs e docs
  (excl. `node_modules/`, `data/`, `evidence/`, `dist/`): **zero segredos
  reais**. Os únicos hits são a palavra "token" como símbolo de cripto-activo
  (ex.: `"token": "SOL"` em `dashboard/src/lib/realSnapshot.ts`) e campos de
  domínio (`token_enrichment`, `token_authorities`).
- `.env` **não existe**; só `.env.example` com placeholder `<redacted>`
  (comentado). `.gitignore` cobre `.env*` (excepto example), `data/`,
  `evidence/`, `*.jsonl`. Não há repositório git local (histórico git:
  inexistente — nada a varrer).
- `COINGECKO_API_KEY` lida apenas de `process.env` (`src/coingecko.ts:254`),
  enviada só no header `x-cg-pro-api-key` para `pro-api.coingecko.com`.
  **Teste executado** com chave fictícia `CG-FAKE-AUDIT-KEY-12345`: a chave
  não aparece em outputs, logs nem em nenhuma resposta da API (8 rotas
  varridas, 0 ocorrências). Modo keyless (MCP) não usa chave.
- Dockerfile: sem segredos embutidos (multi-stage, `USER deepsignal`,
  `npm prune --omit=dev`); compose/systemd lêem env file root-only fora do
  repo. **Correcto.**

## 2. Dependências — SEM VULNERABILIDADES CONHECIDAS

- Backend: **zero dependências de runtime** (só devDeps: `tsx@4.23.15`,
  `typescript@5.9.3`, `@types/node@22.20.8`). Superfície de supply-chain
  mínima — o runtime é Node stdlib puro.
- `npm audit` bloqueado pela política do registry interno (403
  `policy_denied` no endpoint de auditoria) — DESCONHECIDO por essa via.
  Alternativa executada: consulta OSV (`api.osv.dev/v1/querybatch`) a
  **142 pacotes distintos** dos dois `package-lock.json` (backend +
  dashboard, incluindo transitivas): **0 vulnerabilidades conhecidas**
  (13 dez 2026). Versões principais: react/react-dom 19.3.1, vite 8.4.2,
  three 0.187.0, gsap 3.15.1, tailwindcss 4.3.5, lucide-react 1.91.0.
- Lockfiles presentes e usados com `npm ci` (build reprodutível).

## 3. Superfície de entrada (API :8790) — testada em execução

Arquitectura: API **só de leitura** sobre estado em memória; nenhum handler
lê corpo de pedidos, escreve ficheiros a partir de input, ou executa
comandos. Sem base de dados (JSONL append-only) — injecção SQL/NoSQL/comandos
não aplicável por desenho (verificado: sem `eval`, `Function`, `exec/spawn`
em `src/`; `execFile` só em teste, com argumentos fixos).

Testes dinâmicos executados (antes → depois das correcções):

| Teste | Antes | Depois |
|---|---|---|
| `POST/PUT/DELETE/PATCH /api/pools` | 200 (método ignorado) | **405** |
| `GET /api/briefs/%E0%A4%A` (URI malformado) | 500 `URIError: URI malformed` | **400** genérico |
| Path traversal (`..%2f`, `%2e%2e`, `/../.env`) | 404 | 404 (inalterado) |
| URL 100 KB | 431 (Node) | 431 |
| POST corpo 5 MB | 200 (ignorado) | 405 |
| Rajada 300 pedidos | 300×200 (sem limite) | — |
| Rajada 700 pedidos | — | 664×200 + **36×429** (rate limit activo) |
| Fluxo legítimo brief por id | 200 | 200 |

Findings e correcções:

- **[MÉDIO] CORS `Access-Control-Allow-Origin: *`** em todas as respostas —
  qualquer site podia ler a API a partir do browser de um visitante.
  **Corrigido:** allowlist de origens (env `CORS_ORIGINS`; por omissão só
  origens locais do dashboard 5173/4173); origem não listada recebe **sem**
  header ACAO (provado: origem `evil.example` → 0 headers; `localhost:5173`
  → ACAO correcto; preflight OPTIONS → 204).
- **[MÉDIO] Servidor escutava em todas as interfaces** (`listen(PORT)` sem
  host). O compose já restringia a `127.0.0.1`, mas a unit systemd não.
  **Corrigido:** bind por omissão `127.0.0.1` (env `HOST` para exposição
  deliberada atrás de reverse proxy). Provado com `ss`: `127.0.0.1:8790`.
- **[BAIXO] Sem rate limiting.** **Corrigido:** token bucket por IP
  (600/min, generoso para o dashboard; rajada de 700 → 429 a partir do
  limite).
- **[BAIXO] Métodos não-GET aceites.** **Corrigido:** só GET/HEAD/OPTIONS;
  restantes → 405.
- **[BAIXO] Erro 500 devolvia `String(e)`** (fuga de detalhe interno) e URI
  malformado gerava 500. **Corrigido:** 500 genérico `internal error` (detalhe
  só no log do servidor); id malformado → 400.
- **[BAIXO] Sem headers de segurança.** **Corrigido:** `X-Content-Type-Options:
  nosniff`, `Cache-Control: no-store`, `Referrer-Policy: no-referrer`
  (provados em `curl -sI`).
- **[INFO] 404 lista as rotas.** Aceite: API pública de leitura documentada
  no README; a lista não revela nada sensível.

## 4. Autenticação/autorização

- Não há autenticação — **por desenho**: API de leitura de dados de mercado
  públicos + análises paper-only; nenhum dado pessoal, nenhuma operação de
  escrita, nenhum segredo nas respostas (`/api/evidence` expõe só metadados
  — verificado: 0 ocorrências de `payload` na resposta; payloads completos
  ficam em `data/` fora do repo público).
- Risco aceite: se a API for exposta publicamente (reverse proxy), qualquer
  pessoa lê as análises. Mitigações presentes: bind localhost por omissão,
  compose com `127.0.0.1:8790`, rate limit, CORS restrito. Autenticação
  fica registada como melhoria futura se houver exposição pública deliberada.
- Chave CoinGecko: ver §1. Rate limiting de saída: retries com backoff
  exponencial + jitter, só em falhas transitórias (429/5xx/rede); 4xx falha
  de imediato — comportamento correcto e testado pela suite.

## 5. Integridade de dados

- Respostas CoinGecko validadas por normalização tipada (`num()`/`str()` com
  guardas `Number.isFinite`; `extractPools` exige array; autoridades
  desconhecidas permanecem UNKNOWN, nunca PASS — coberto por testes).
- **[BAIXO] Endereço de token interpolado no path REST**
  (`/tokens/${addr}/info`) — um endereço malicioso vindo do upstream podia
  alterar o path (SSRF/path injection de baixo impacto: host fixo).
  **Corrigido:** validação de forma base58 (32–44 chars) + `encodeURIComponent`;
  endereços inválidos são saltados com erro registado. Provado em execução:
  `../../etc/passwd` e string de 5 000 chars → `invalid token address shape`.
  No caminho MCP os endereços já iam escapados via `JSON.stringify`; aplicada
  a mesma filtragem por defesa em profundidade.
- **[BAIXO] Corpo de resposta upstream sem limite de tamanho** (risco de
  memória com resposta gigante). **Corrigido:** cap de 10 MB com leitura em
  stream + verificação de `Content-Length`.
- **[BAIXO] `JSON.parse` sem guarda no REST** — JSON inválido do upstream
  propagava como excepção crua. **Corrigido:** erro claro e contido.
- **[MÉDIO] Falha do primeiro ciclo impedia o arranque da API** (upstream em
  baixo → processo morria antes de abrir a porta; o dashboard nunca chegava
  ao fallback). **Corrigido:** a API abre com estado vazio e o intervalo
  repete o ciclo. Disponibilidade, sem alteração de comportamento funcional.
- **[BAIXO] Linha JSONL corrupta derrubava o arranque** das stores.
  **Corrigido:** parse tolerante por linha (linha corrupta é saltada) em
  ledger, activity, alerts e paperLab.
- Ledger: SHA-256 sobre JSON canónico (chaves ordenadas) — determinístico e
  reproduzível. Verificador **independente** (`scripts/verify-ledger.mjs`,
  não importa código DeepSignal) executado: ledger real **343 registos /
  86 ciclos, 0 problemas**; ledger da corrida de auditoria 8/8 válido;
  **teste de adulteração executado**: payload alterado → `INVALID` detectado
  (mismatch de hash/bytes). Integridade ≠ veracidade da origem — declarado.
- XSS: dashboard React sem `dangerouslySetInnerHTML`/`innerHTML` (scan
  limpo); nomes de pools vindos do upstream são renderizados como texto
  escapado pelo React; API responde `application/json` + `nosniff`.
  Prototype pollution: sem merges de objectos não confiáveis; `Map`/`find`
  por id — sem vector identificado.

## 6. Configuração

- Docker: multi-stage, utilizador não-root, `read_only`, `cap_drop: ALL`,
  `no-new-privileges`, limites de memória/CPU, healthcheck. systemd:
  `ProtectSystem=strict`, `NoNewPrivileges`, `PrivateTmp`, `MemoryMax`.
  **Correcto.**
- **[INFO] `sourcemap: true` no build do dashboard** expunha o fonte no
  bundle público. **Corrigido** para `false` (build verificado: 0 ficheiros
  `.map`). O repo de submissão é público de qualquer forma; higiene apenas.
- Dashboard chama `http://localhost:8790` (hardcoded): servido por HTTPS
  público, o modo live falha por mixed-content e cai para o snapshot real
  embutido — comportamento honesto e já documentado; registado como limitação
  conhecida, não como falha de segurança.
- Keyless vs keyed: keyless MCP é o caminho principal e provado (ciclo real
  executado nesta auditoria: 60 pools, transport `coingecko-mcp-keyless`,
  0 erros); REST com chave só activa com `COINGECKO_API_KEY` presente.
  Ambos preservados para a submissão.
- Smoke HTTP a `127.0.0.1:8790` (pendente do CP2): **executado e verde**
  nesta auditoria (health 200, rotas funcionais, ciclo real completo) —
  o CP2 de 14 dez 21:00 pode limitar-se a reconfirmar.

## 7. Correcções aplicadas (ficheiros e SHA-256 pós-correcção)

| Ficheiro | Correcção | SHA-256 |
|---|---|---|
| `src/server.ts` | CORS allowlist, rate limit, 405, 400/500 genéricos, headers | `92cb8e2c…dc23` |
| `src/index.ts` | bind `127.0.0.1` (env `HOST`), arranque resiliente | `cd3a3ede…e46e` |
| `src/coingecko.ts` | validação de endereços, cap 10 MB, JSON guardado | `8b08e2c8…436` |
| `src/ledger.ts` | parse JSONL tolerante | `f9f09f06…8a70` |
| `src/activity.ts` | parse JSONL tolerante | `aec74268…a70` |
| `src/alerts.ts` | parse JSONL tolerante | `cc735bba…7f2` |
| `src/paperLab.ts` | parse JSONL tolerante | `50ddee59…9a3b` |
| `dashboard/vite.config.ts` | `sourcemap: false` | `6583e2ff…715` |

**Prova pós-correcção:** `npm run typecheck` limpo; `npm test` **33/33 PASS**
(executado 2×); `npm run build` backend OK; build dashboard OK (0 `.map`);
servidor reconstruído testado dinamicamente (tabela §3); ledger real
verificado 343/343; OSV 142 pacotes, 0 vulnerabilidades.

## 8. Riscos restantes (aceites, com justificação)

1. **API sem autenticação** — aceite: leitura pública paper-only, bind
   localhost, rate limit e CORS restrito. Reavaliar se houver exposição
   pública deliberada.
2. **Veracidade dos dados CoinGecko** — fora do controlo do código;
   mitigado por caps de confiança (89/74), estados UNKNOWN e recusa de
   conclusões sem evidência. Integridade do ledger não é veracidade.
3. **`COINGECKO_MCP_URL` configurável por env** — controlado pelo operador;
   quem controla o env controla o processo. Sem acção.
4. **Erros upstream truncados em logs de actividade** (≤200 chars, expostos
   via `/api/activity`) — podem incluir texto de erro do upstream; sem
   segredos envolvidos (a chave nunca é ecoada). Aceite.
5. **`canonicalJson` recursivo** — payloads upstream têm profundidade
   limitada na prática; cap de 10 MB limita o pior caso. Aceite.
6. **Imagem base `node:22-alpine` sem pin por digest** — INFO; pin
   recomendado numa futura manutenção, sem impacto na submissão.
7. **Elegibilidade de Portugal** no Long Tail — não é AppSec; risco já
   registado em SUBMISSAO-15DEZ.md.

## 9. Estado para a submissão

Auditoria AppSec **concluída e verde**. Restam, fora desta auditoria:
confirmação da chave Analyst pelo Founder (keyless já funcional), criação do
repo público e submissão — todos dependentes de aprovação expressa. Nenhuma
alteração funcional de comportamento: decisões, scores, caps e ledger
inalterados (33/33).
