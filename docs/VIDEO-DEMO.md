# ORION DeepSignal — Guião do Vídeo Demo (≤ 3 min)

**Vídeo demo principal (submissão):** `docs/demo/deepsignal-demo-narrado-en.mp4` (163,5 s, narração EN aprovada pelo Founder em 15 dez 2026, legendas EN). Versão sem voz: `docs/demo/deepsignal-demo.mp4` (163,5 s). Script da narração: `docs/demo/deepsignal-narracao-en.md`.
**Capturas:** `docs/demo/01-hero-radar.png` … `07-actividade.png`.
Gravação: Playwright/Chromium real sobre o dashboard com a API do agente ligada
(ciclo real, não mockup). Para regravar: `npm run serve` (API) + servir `dashboard/dist`,
depois percorrer as secções pela ordem abaixo.

## Guião (narração sugerida, pt-PT)

| Tempo | Ecrã | Narração |
|---|---|---|
| 0:00–0:15 | Hero + Market Radar (`01-hero-radar.png`) | "ORION DeepSignal — um agente autónomo que investiga mercados Solana com dados CoinGecko em tempo real. Não negoceia: investiga, pontua risco e prova cada número." |
| 0:15–0:35 | Mercados (`02-mercados.png`) | "A cada ciclo, o agente descobre pools trending, top-volume e novos — 60 pools analisados, 15 briefs completos, sem intervenção humana." |
| 0:35–0:55 | Risco / Risk Fingerprint (`03-risco.png`) | "Cada token recebe um Risk Fingerprint de 8 dimensões e um score de confiança. Quando os dados não chegam, o agente recusa concluir — diz 'evidência insuficiente' em vez de inventar." |
| 0:55–1:20 | Briefs + Investigações (`04-briefs.png`) | "Anomalias disparam investigações autónomas: hipóteses cruzadas entre janelas de volume, traders e preço cross-pool, com veredictos supported, contradicted ou unresolved." |
| 1:20–1:45 | Evidence Explorer (`05-evidencias.png`) | "Cada análise é rastreável: endpoint, timestamp, metodologia e SHA-256 do payload bruto. Um verificador independente recalcula os hashes — integridade provada, sem confundir integridade com verdade da origem." |
| 1:45–2:10 | Paper Lab (`06-laboratorio.png`) | "As decisões são simuladas e avaliadas no ciclo seguinte — sem look-ahead: a entrada fica congelada no momento da decisão, e fees e slippage são sempre deduzidos." |
| 2:10–2:30 | Actividade (`07-actividade.png`) | "O Agent Activity Monitor mostra tudo o que o agente fez, com timestamps. E se a API falhar, há retry com backoff e fallback automático — provado com falha forçada." |
| 2:30–2:45 | Fecho (hero) | "ORION DeepSignal. Investigação autónoma, evidência reproduzível, zero fundos movimentados. Powered by LumiaProAI." |

## Regras de honestidade do vídeo

- Mostrar apenas dados reais do ciclo em curso; nenhum número encenado.
- Declarar "paper-only / simulação" na secção do Paper Lab.
- Não prometer rentabilidade; anomalia ≠ fraude (sinal de investigação).
- Submissão do vídeo ao concurso só após aprovação do Founder.
