# DeepSignal — CP1 (13 dez 18:00) e CP2 antecipado (13 dez ~11:00)

## CP2 antecipado — demo em ambiente limpo a partir do README
Executado 2026-12-13 ~11:00 Lisboa em cópia limpa (`/tmp/deepsignal-cp2`, sem
`node_modules/`, `dist/`, `data/`, `evidence/`):

- `npm ci` (backend): OK (6 pacotes)
- `npm test`: **33/33 PASS**, 0 falhas (21,4 s)
- `npm run typecheck`: OK, sem erros
- `npm run build` (backend): OK, `dist/` gerado
- Dashboard: `npm ci` OK (55 pacotes); `npm run build`: **OK** (vite, 4,59 s;
  `dist/index.html` 30,25 kB)
- `npm run serve`: processo arrancou sem erro no log; o smoke HTTP a
  `127.0.0.1:8790` **não pôde ser verificado nesta etapa** (restrição de
  egress da preparação em background negou os pedidos locais). Repetir o
  smoke HTTP no CP2 de 14 dez 21:00 a partir da sessão principal.
- Vídeo demo: SHA-256 confere com SUBMISSAO-15DEZ.md
  (`08e91780…15a7`); `03-risco.png` idem (`e10180e4…f441`).

Conclusão: o pacote congelado instala, testa e compila de raiz. Nada foi
alterado no pacote congelado; a cópia de teste vive em `/tmp`.

## CP1 (hoje 18:00) — o que falta
- Chave CoinGecko Analyst: formulário submetido 12 dez 11:08; a chave chega
  por email à caixa comercial (Purelymail, ainda não ligada à Muse) — só o
  Founder a pode confirmar. Sem chave, modo keyless funcional e submissão
  de 15 dez não bloqueada.
- Auditoria appsec pré-submissão (OBJ-130a145265): criada 12 dez em
  `a_planear`; sem conclusão registada nos ficheiros locais à hora deste CP.
- Aprovação final: 15 dez 09:00 (cron `deepsignal-aprovacao-final` activo);
  prazo de submissão 15 dez 23:59 UTC.
