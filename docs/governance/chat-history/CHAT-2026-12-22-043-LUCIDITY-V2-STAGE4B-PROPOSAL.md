# CHAT-2026-12-22-043 — AS e proposta Lucidity V2 Etapa 4B

- Data: 2026-12-22
- Elemento CODEX: Lucidity V2 — Etapa 4B (Read API, publicação, consumidores e UI)
- Estado: PROPOSTA DOCUMENTAL PUBLICADA — IMPLEMENTAÇÃO NÃO AUTORIZADA
- Referência: resposta do proprietário "AS" após recomendação de preparar proposta formal da Etapa 4B.

## 1. Escopo do AS

O AS autorizou a preparação da proposta formal e a continuidade documental recomendada. Não foi interpretado como autorização para implementar APIs, exportador, alterações de app, UI, consumidores, migração ou rollout.

## 2. Evidência revalidada no repositório

- `apps/web/next.config.ts` usa `output: 'export'`, `trailingSlash: true` e `basePath` configurável.
- `apps/web/package.json` usa Next 16.3.3/React 19.2.3 e não declara dependência Lucidity.
- `packages/lucidity-contract` expõe V1 na raiz e Store V2 no subpath `./v2-store`; Store exige Node >=22.21.0 <23.
- `apps/web/app/day-001/page.tsx` renderiza `LucidityPanel state="LEGACY_UNCLASSIFIED"`.
- `LucidityPanel.tsx` identifica explicitamente a camada como V1 e não consome Records/Events V2.
- Workflow Day 001 Web E2E run 51054337525 falhou na instalação: `pnpm install --frozen-lockfile` sem `pnpm-lock.yaml`; build e E2E foram ignorados.
- A Etapa 4A está integrada pelo PR #106, merge commit 8f4002fe0c1cc1913c76ce25a39c895f4f7a160f.

## 3. Decisão arquitetural recomendada

A configuração estática do Next torna inadequado adicionar rotas HTTP dinâmicas ou abrir SQLite no browser. O Store permanece fonte operacional local; o app deve consumir uma projeção pública JSON, determinística e versionada, gerada offline por ferramenta controlada.

A proposta separa:
- 4B.1: Read API sem escrita, schema de projeção, manifesto explícito de publicação por registro/campo, exportador offline fail-closed, testes, documentação e CI.
- 4B.2: consumidores e UI estática, incluindo Day 001, após prova de segurança/publicação da 4B.1 e correção do workflow Web.

O manifesto de publicação é independente da autoridade canônica. HNK_APPROVED/REVIEWED não concede por si só permissão de divulgação. Sem liberação explícita, registro não aparece na projeção. Banco SQLite, WAL/SHM, backups integrais e payloads privados não são publicados.

## 4. Artefato publicado

`docs/architecture/LUCIDITY_V2_STAGE4B_READ_API_PUBLICATION_AND_CONSUMERS_PROPOSAL_V0.1_DRAFT.md`

A proposta contém evidências, arquitetura, escopo por incremento, critérios de aceite, riscos, exclusões e texto exato para decisão.

## 5. Limites

- Nenhum código foi implementado nesta etapa.
- Nenhum arquivo do app, API, UI ou consumidor foi alterado.
- Nenhum schema Record/Event V0.3, Store ou contrato V1 foi alterado.
- Não houve publicação de dados Lucidity.
- Etapa 4B.2 e Etapa 5 permanecem não autorizadas.
- F-01 continua aberto até conformidade sistêmica e consumidores comprovados.

## 6. Próximo gate

Submeter ao proprietário a decisão explícita para autorizar somente 4B.1. A aprovação documental da proposta não equivale à autorização de implementação.
