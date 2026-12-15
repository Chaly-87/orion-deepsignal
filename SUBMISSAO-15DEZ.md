# ORION DeepSignal — Preparação de submissão (15 dez 2026)

Estado: **preparado, NÃO submetido, repo NÃO publicado.** Submissão só com aprovação do Founder.

## Entregáveis prontos
- [x] Aplicação funcional: backend Node/TS (`npm start`, API :8790) + dashboard React (`dashboard/`, build OK)
- [x] Testes: **33/33 a passar** (`npm test`)
- [x] README completo (33 testes, passos backend + dashboard, API, limitações honestas)
- [x] `.env.example` sem credenciais (chave Analyst opcional, backend-only)
- [x] Vídeo demo ≤3 min: `docs/demo/deepsignal-demo.mp4` — **163,5 s**, legendas EN queimadas (`docs/demo/legendas-en.srt`), gravado pós-cap de confiança (badges máx. 89% "com ressalvas"; nenhum badge de confiança 100%)
  - SHA-256: `08e917803e41d3c1708ab1057e0f7392b06aa9093278603f67df5f3710bf15a7`
- [x] Capturas: `docs/demo/01–07*.png`; `03-risco.png` regenerada pós-cap (mapa de risco + alertas do ciclo 10:50 UTC)
  - SHA-256 03-risco: `e10180e47805f0813d3c6ba4f192069b08b4ad0c375b7b4122b12d818ff5f441`
- [x] Documentação técnica: `docs/TECHNICAL.md`, `docs/VIDEO-DEMO.md`, `docs/VPS-INTEGRATION.md`
- [x] Funcionalidade nova identificada: Risk Gate + Evidence Ledger SHA-256 + Confidence Engine com caps + Paper Lab anti-look-ahead (README/TECHNICAL)
- [x] Evidências de autonomia: ciclos reais, investigações autónomas, recuperação de falha forçada (`evidence/`, `data/` — fora do repo público)

## Higiene do repo
- `.gitignore` cobre `node_modules/`, `dist/`, `.env*` (excepto `.env.example`), `data/`, `evidence/`, `*.jsonl`, `*.webm`
- Scan de segredos executado (12 dez): **limpo** — sem chaves/tokens reais; `.env.example` só com placeholder `<redacted>`; nenhum `.env` presente
- Sem código ORION/ATLAS proprietário; ATLAS Mainnet Hard Lock intacto; zero movimentação de fundos

## Pendente (Founder / 15 dez)
- [x] **Chave CoinGecko Analyst RECEBIDA e confirmada na caixa comercial (2026-12-13 23:53 WET, leitura webmail Purelymail):** email de Brian Lee <brian.lee@coingecko.com> de 2026-12-12 11:09, assunto «Your Coingecko API key for the Long Tail hackathon»; plano Analyst válido até 31 dez 2026; Pro API `https://pro-api.coingecko.com/api/v3`, header `x-cg-pro-api-key`. **O valor da chave NÃO está registado em nenhum ficheiro** (credencial — só no email original). Pendente: (1) introdução da chave pelo Founder via página segura (conector custom.coingecko) — nunca em chat/ficheiros; (2) teste do caminho com chave antes da aprovação final de 15 dez 09:00; (3) CP2 de 14 dez 21:00 reconfirma. Caminho keyless continua funcional e preservado como alternativa.
- [x] **Chave LIGADA e caminho com chave TESTADO (2026-12-14 00:11–00:20 WET):** Founder introduziu a chave na página segura — conector `custom.coingecko` activo (host `pro-api.coingecko.com`, header `x-cg-pro-api-key`; helper `~/workspace/custom-connectors/custom.coingecko/bin/client.py`). Provas por execução: `ping` HTTP 200 (972 ms, credencial transportada); `/key` HTTP 200 — plano «Other», 500 pedidos/min, 500.000 créditos mensais, 499.999 restantes; pools Solana trending HTTP 200 (20 pools, 925 ms). DeepSignal com chave (surrogate no processo de teste, valor real nunca em ficheiros/logs): suite **33/33 PASS**; transporte REST `coingecko-rest` — 60 pools em 1,57 s, token infos 3/3, total 3,08 s; ciclo completo MCP 60 pools/15 briefs/0 erros em 7,1 s; smoke HTTP `/api/briefs` 200; ledger válido (355 registos, 0 problemas). Comparação keyless: mesmos campos de dados (mesma família onchain); REST público 60 pools em 1,78 s, total 6,82 s, com 1 falha transitória retryable observada (classe rate-limit) antes de sucesso na repetição. **Recomendação:** apresentar o caminho com chave como via REST principal de recurso (arquitectura já: MCP primário → REST Pro com chave → GeckoTerminal público keyless como último recurso documentado). A chave melhora fiabilidade e margem de rate-limit; não acrescenta campos observados aos payloads de pools. Achado registado: com o MCP inacessível, o retry demora >300 s antes do fallback REST — sem alteração ao código congelado sem aprovação; CP2 de 14 dez 21:00 reconfirma o estado. Valor da chave nunca registado; scan final limpo.
- [ ] Criar repositório GitHub público (só código autorizado) — requer aprovação
- [ ] Upload do vídeo e preenchimento do formulário Superteam Earn — requer aprovação
- [x] Checkpoint CP2 antecipado (13 dez ~11:00): ambiente limpo — npm ci OK, testes 33/33, typecheck+build backend OK, build dashboard OK; smoke HTTP por repetir no CP2 de 14 dez 21:00 (ver CP1-CP2-13DEZ.md)
- [x] **Auditoria AppSec concluída (13 dez ~19:56, execução local Muse)** — ver `AUDITORIA-APPSEC-13DEZ.md`: 0 Críticos/Altos; 3 Médios + 6 Baixos corrigidos (CORS allowlist, bind 127.0.0.1, rate limit, 405/400/500 genéricos, headers de segurança, validação de endereços, cap 10 MB upstream, arranque resiliente, JSONL tolerante, sourcemap off); testes **33/33 verdes** pós-correcção; segredos limpos; OSV 142 pacotes 0 vulnerabilidades (npm audit bloqueado pelo registry — via OSV); ledger real verificado 343/343 + teste de adulteração detectado; smoke HTTP 8790 executado e verde (CP2 14 dez 21:00 só reconfirma)
- [ ] Submissão final até 15 dez 23:59 UTC — só com aprovação expressa

## Notas honestas
- "100%" visível na UI refere-se a completude do Risk Gate e ao controlo de zoom do radar — não é confiança; confiança está capped a 89% com ressalvas declaradas.
- Integridade criptográfica do ledger ≠ veracidade dos dados de origem (declarado na documentação).
- Elegibilidade de Portugal não confirmada explicitamente nas regras — risco residual registado.
