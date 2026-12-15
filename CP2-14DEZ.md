# DeepSignal — CP2 (14 dez 2026, 21:00 WET) — smoke HTTP repetido

Executado em cópia limpa do pacote congelado (sem `node_modules/`, `dist/`,
`data/`, `evidence/`), sem alterar o original (`src/` idêntico por `diff -rq`).
Cópia de trabalho e logs em
`~/workspace/goals/lumiaproai-business-intelligence/hidden_files/deepsignal-cp2-14dez/`.
Nota operacional: a primeira tentativa em `/tmp` falhou por `no space left on
device` (tmpfs de 512 MB cheio com a cópia de 281 MB) — falha de ambiente,
não do pacote; repetido com sucesso na workspace.

## Instalação e build (cópia limpa)

- `npm ci` (backend): OK — 6 pacotes, ~5 s
- `npm run build` (backend): OK — `dist/` gerado (tsc sem erros)
- Dashboard `npm ci`: OK; `npm run build`: OK — vite 8.4.2, 2.231 módulos,
  1,84 s; `dist/index.html` 30,25 kB (idêntico ao CP2 antecipado)

## Smoke HTTP real — `npm run serve` em 127.0.0.1:8790

Arranque: primeiro ciclo completo antes da abertura da API —
`cycle_2026-12-14T20-59-34-799Z`, transporte `coingecko-mcp-keyless`,
60 pools, 15 briefs, decisões {INVESTIGATE 6, WATCH 3, AVOID 6},
9 investigações, 11 alertas, **0 erros**; API em
`http://127.0.0.1:8790` (bind loopback confirmado no log e por `ss`).

| Pedido | Código | Tempo | Bytes |
|---|---|---|---|
| GET /api/health | 200 | 0,002 s | 121 |
| GET /api/pools | 200 | 0,051 s | 176.577 |
| GET /api/briefs | 200 | 0,009 s | 396.617 |
| GET /api/fingerprints | 200 | 0,002 s | 38.033 |
| GET /api/confidence | 200 | 0,002 s | 34.342 |
| GET /api/investigations | 200 | 0,003 s | 26.130 |
| GET /api/decisions | 200 | 0,005 s | 7.320 |
| GET /api/paper | 200 | 0,002 s | 11.109 |
| GET /api/activity | 200 | 0,002 s | 10.566 |
| GET /api/alerts | 200 | 0,003 s | 16.433 |
| GET /api/evidence | 200 | 0,056 s | 5.251 |
| GET /api/ledger | 200 | 0,006 s | 5.251 |
| GET /api/cycle | 200 | 0,002 s | 53.989 |
| GET /nonexistent | 404 | 0,002 s | 336 |
| POST /api/pools | **405** | — | — |
| GET /api/briefs/%E0%A4%A (URI malformado) | **400** | — | — |

Headers provados em `/api/health`: `X-Content-Type-Options: nosniff`,
`Cache-Control: no-store`, `Referrer-Policy: no-referrer` — as correcções
AppSec estão activas no pacote congelado. `/api/evidence`: 4 registos do
ciclo com SHA-256 (ex.: `c0d32422…11d`). Dashboard servido em loopback
(127.0.0.1:4173): `GET /` → 200, 0,014 s, 30.257 B, título correcto.
Limpeza confirmada: nenhum listener residual em 8790/4173 (`ss`).

## Auditoria AppSec OBJ-5472800f53 (ORION MCP) — validação independente

Estado ORION (via `orion_get_mission_status` / `orion_get_quality_report`):
objectivo `aguarda_aprovacao`, **6/6 missões `falhado`, 0 prontas**;
notas 90 apenas estruturais em 2 missões («a nota do gate não é
certificação independente», declarado pelo próprio ORION).

Validação de factualidade dos artefactos (conteúdo lido via
`orion_get_mission_artifact`, SHA-256 conferem com a listagem):

- `secrets-review` (877 B, `326107d3…5c6b`): honesto mas inútil — estado
  `blocked`, «Unable to access workspace files», 0 findings por falta de
  acesso; timestamp `2025-01-15` (não é a data real de execução).
- `error-handling` (9.939 B, `1d7a119b…f4004`): **fabricado/genérico** —
  cita MySQL (`ER_NO_SUCH_TABLE`), `GET /api/v1/users/123`, Winston/Pino,
  Elasticsearch e CPF/CNPJ, nada disto existe no DeepSignal; data
  `2025-01-15`. Não é evidência sobre este código.

**Conclusão:** a auditoria ORION OBJ-5472800f53 NÃO é válida como prova
AppSec (sem acesso ao código + artefacto fabricado). A auditoria válida é
a local executada pela Muse sobre o código real
(`AUDITORIA-APPSEC-13DEZ.md`): 0 Críticos/Altos, 3 Médios + 6 Baixos
corrigidos, 33/33 testes verdes. Verificação independente nesta corrida:
os 8 SHA-256 pós-correcção da tabela §7 da auditoria conferem com os
ficheiros actuais (recalculados: `src/server.ts 92cb8e2c…dc23`,
`src/index.ts cd3a3ede…e46e`, `src/coingecko.ts 8b08e2c8…436`,
`src/ledger.ts f9f09f06…8a70`, `src/activity.ts aec74268…a70`,
`src/alerts.ts cc735bba…7f2`, `src/paperLab.ts 50ddee59…9a3b`,
`dashboard/vite.config.ts 6583e2ff…715`); vídeo demo
`08e91780…15a7` e `03-risco.png e10180e4…f441` conferem com
SUBMISSAO-15DEZ.md. O smoke acima reprovou em execução os comportamentos
corrigidos (405, 400, headers, bind loopback).

## Alternativas CoinGecko — ambas preservadas

- **Keyless (provada nesta corrida):** ciclo MCP completo, 60 pools,
  0 erros — caminho principal funcional sem chave.
- **Com chave Analyst:** confirmada e testada em 14 dez 00:11–00:20 WET
  (conector `custom.coingecko`; 33/33 PASS; REST 60 pools/1,57 s) —
  registo em SUBMISSAO-15DEZ.md; valor da chave nunca em ficheiros.
  Recomendação mantém-se: REST com chave como via principal de recurso,
  keyless como último recurso.

## Veredicto CP2

**PASSA.** O smoke HTTP que ficou por verificar no CP2 antecipado está
verde em cópia limpa: instala, compila, serve e responde em todas as
rotas, com ciclo real keyless completo. Sem falhas nem bloqueios do
pacote. Único achado: a auditoria ORION OBJ-5472800f53 é inválida como
prova (ver acima) — não bloqueia, porque a auditoria local verificada a
substitui integralmente. Pacote apto para a aprovação final de
15 dez 09:00. 0 €; nada submetido nem publicado nesta tarefa.
