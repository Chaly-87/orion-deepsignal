# ORION DeepSignal — Documentação Técnica (Checkpoint 01)

**Produto:** agente autónomo de investigação de mercados Solana (paper-only).
**Marca:** ORION DeepSignal — Powered by LumiaProAI. **Investimento:** 0 €. **Fundos movimentados:** zero, por desenho.

## Arquitectura

```
CoinGecko MCP (keyless) ──retry/backoff──┐
                                         ├─► Scanner (ciclo autónomo)
REST fallback (CoinGecko Pro c/ chave    │     ├─► Evidence Ledger (SHA-256, append-only)
 ou GeckoTerminal público) ──────────────┘     ├─► Risk Gate + Risk Fingerprint (8 dims)
                                               ├─► Confidence Engine (recusa honesta)
                                               ├─► Autonomous Investigation (hipóteses cruzadas)
                                               ├─► Paper Lab (decisões simuladas, anti-look-ahead)
                                               ├─► Alertas + Activity Monitor
                                               └─► API HTTP :8790 ──► Dashboard premium
```

Módulos em `src/`: `coingecko.ts` (clientes MCP/REST + retry), `scanner.ts` (ciclo),
`ledger.ts`, `riskGate.ts`, `fingerprint.ts`, `confidence.ts`, `investigation.ts`,
`decisions.ts`, `paperLab.ts`, `alerts.ts`, `activity.ts`, `server.ts`, `index.ts`.

## 1. Evidence Ledger — persistência e integridade

- Formato: JSONL append-only em `data/ledger.jsonl`. Cada registo: `id`, `cycleId`,
  `timestampUtc`, `endpoint` (origem), `transport`, `methodology`, `sha256`,
  `payloadBytes`, `payload` (resposta bruta completa).
- Hash: SHA-256 sobre JSON canónico (chaves ordenadas) do payload.
- Persistência: `init()` relê o ficheiro completo no arranque; appends nunca reescrevem
  histórico. Provado por teste de reinício (nova instância sobre o mesmo directório:
  entradas, hashes e appends posteriores preservados) e por 4+ ciclos reais executados
  como processos separados sobre o mesmo ledger (51 registos, 13 ciclos, verificação VALID).
- **Verificador independente:** `scripts/verify-ledger.mjs` — não importa nenhum código
  do DeepSignal; reimplementa canonicalização + SHA-256 e valida campos de origem
  (endpoint `METHOD /path`, transporte em allowlist, timestamp UTC não-futuro,
  metodologia auditável, ids únicos, `payloadBytes`). Exit 0/1/2. Testes provam que
  rejeita payload adulterado (SHA-256 MISMATCH) e proveniência removida.

> **Integridade criptográfica ≠ veracidade da origem.** O SHA-256 prova que o payload
> guardado é bit-a-bit o payload hasheado no momento do registo. Não prova que a API
> upstream disse a verdade. A veracidade da origem é tratada separadamente:
> cross-checks entre endpoints/DEXes nas investigações, metodologia declarada em cada
> registo, estados "insufficient evidence" e recusas do Confidence Engine.

## 2. Paper Lab — anti look-ahead bias

Invariantes (implementadas em `paperLab.ts`, provadas em `test/checkpoint01.test.ts`):

1. **Separação temporal:** uma decisão só é avaliada contra pools de um ciclo
   *posterior* (`cycleId` diferente) e estritamente depois do seu `timestampUtc`
   (registos com data futura são ignorados — guarda temporal).
2. **Entrada congelada:** preço de entrada, reserva, risco e confiança usados na
   avaliação são os valores gravados no momento da decisão; dados posteriores só
   fornecem o preço de saída, nunca reescrevem a entrada.
3. **Histórico imutável:** a avaliação acrescenta um registo que substitui por `id`
   (latest-wins na leitura); a linha original da decisão nunca é editada.
4. **Custos sempre deduzidos:** fees de swap 0,25%×2 (pressuposto declarado) +
   slippage constant-product sobre o nocional hipotético ($100) vs. reserva do pool.
   Sem reserva conhecida, retorno líquido = `null` (nunca zero fabricado).
5. **Sem preço de saída → `inconclusive`**, nunca um retorno inventado.

Evidência em produção: cada ciclo avaliou exactamente as 15 decisões do ciclo
anterior (`paperEval=15`), nunca as do próprio ciclo.

Limitação declarada: janelas de avaliação curtas entre ciclos de prova produzem
estatísticas paper pouco significativas; o laboratório regista isso honestamente
(gross ≈ 0%, net negativo por custos) em vez de o esconder.

## 3. Recuperação automática de falhas de API

- `withRetry` (em `coingecko.ts`): 3 tentativas, backoff exponencial 400ms→4s + jitter.
  Repete apenas falhas transitórias (rede/abort, HTTP 429/5xx); erros não-transitórios
  (400/401/403) falham de imediato. Sessão MCP é invalidada após falha para forçar re-init.
- Fallback de transporte: MCP → REST (CoinGecko Pro se `COINGECKO_API_KEY` existir;
  senão GeckoTerminal público). Cada recuperação é registada no Activity Monitor
  (`api_recovered_after_retry` / `mcp_failed_fallback_rest`).
- **Prova com falha forçada (12 dez 2026):** `COINGECKO_MCP_URL=https://127.0.0.1:9/mcp`
  → "MCP fetch failed after 2 retries; REST fallback engaged" → ciclo completo via
  `geckoterminal-rest-public`: 60 pools, 15 briefs, 9 investigações, 15 avaliações paper.

## 4. Autonomia

- Ciclo completo sem intervenção: descoberta → ledger → enriquecimento → Risk Gate →
  Fingerprint → Confidence → investigações autónomas → Paper Lab → alertas → evidência.
- Provado: 3 ciclos consecutivos como processos separados (reinício entre cada um),
  0 erros, 10 investigações autónomas/ciclo. Resumo em `evidence/checkpoint01-autonomy.json`.
- Modo contínuo: `npm run serve` corre o primeiro ciclo, abre a API e repete a cada
  `SCAN_INTERVAL_MS` (default 5 min).

## 5. API

`GET /api/health`, `/api/pools`, `/api/briefs`, `/api/fingerprints`, `/api/confidence`,
`/api/investigations`, `/api/decisions`, `/api/paper`, `/api/activity`, `/api/evidence`,
`/api/alerts`, `/api/cycle`. Dashboard consome a API com fallback para snapshot real
embutido (rotulado) quando a API está inacessível.

## 6. Testes

`npm test` — 24 testes (17 base + 7 Checkpoint 01), todos offline:
persistência/restart do ledger, verificador independente (aceita válido, rejeita
adulterado e proveniência removida), anti-look-ahead (entrada congelada, custos,
same-cycle/futuro nunca avaliados, inconclusive honesto), retry/backoff.

## 7. Segurança e limites

- Sem chaves no código/repo; chave Analyst (quando existir) só via env do servidor.
  Keyless MCP funciona sem qualquer chave.
- Paper-only: nenhuma assinatura de transacções, nenhuma movimentação de fundos.
- Zero código ORION/ATLAS; nome público sem "ATLAS" (Hard Lock preservado).
- Agregados de pool não provam wash trading; anomalias são sinais de investigação,
  nunca prova automática de fraude — wording imposto nos briefs e investigações.

## Directiva 026 P5 — Confidence caps & Market Radar touch (2026-12-12)

- **Caps por completude** (`src/confidence.ts`): qualquer lacuna declarada limita o score a 89 (confiança absoluta/100 nunca é apresentada); qualquer lacuna relevante (campo core em falta, autoridade não verificada, concentração de holders indisponível, evidência do gate incompleta, sem ledger, histórico multi-janela insuficiente) limita a 74 — a banda **high** exige zero lacunas relevantes; 3+ lacunas ou gate <80% → ≤59; gate <50% → ≤39; sem enriquecimento → ≤64. A avaliação expõe `rawScore`, `cap`, `capped`, `capReasons`, `relevantGaps` e `caveat` (ressalva explícita obrigatória sempre que há lacunas, incluindo na banda high), e a ressalva viaja no `insufficientEvidence` de cada brief. O dashboard reaplica os caps no cliente e mostra «Confiança alta (com ressalvas)». Testes: `test/confidence-cap.test.ts` (9 testes, incl. varredura de invariantes).
- **Market Radar por toque** (`dashboard/src/components/MarketRadar.tsx`): tap selecciona o pool (alvos de toque invisíveis ampliados), arrastar desloca a vista (pan), pinch de dois dedos faz zoom, roda do rato também; botões +/−/Repor acessíveis (alvos ≥44px) e lista ordenada com `aria-pressed` como alternativa completa. Verificado por Playwright mobile 390px (tap/pan/pinch/reset/lista, 0 erros JS, 0 overflow).
