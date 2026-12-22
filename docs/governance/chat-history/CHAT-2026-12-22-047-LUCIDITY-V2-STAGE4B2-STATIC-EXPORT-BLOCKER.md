# CHAT-2026-12-22-047 — Bloqueio de export estático e proposta de consumidor separado

- **Data:** 2026-12-22
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Etapa:** Lucidity V2 — 4B.2
- **Estado:** IMPLEMENTAÇÃO PARCIAL — AJUSTE ARQUITETURAL AGUARDA AS
- **Decisão vigente:** DEC-2026-12-22-016
- **PR em andamento:** #110 (draft; não integrado)

## 1. Evidências confirmadas

A Etapa 4B.2-A gerou lockfile pnpm 12.22.0 de dois documentos:
- boot document registra pnpm 12.22.0;
- project document contém 57 importadores;
- 765 pacotes e 765 snapshots;
- instalação congelada passou em runner limpo.

O servidor estático Node-only criado para teste passou 3/3 testes: rotas com/sem trailing slash, basePath e proteção contra traversal. O workflow executa os testes antes do build.

Next 16.3.3 compila com Webpack após o build script usar `next build --webpack`. TypeScript concluiu após adicionar declarações compatíveis para os módulos JavaScript usados por `LivingBook.tsx` e `HnkGlyph.tsx`.

## 2. Bloqueio arquitetural

O build com `output: 'export'` falha durante coleta de dados porque `apps/web` contém 23 Route Handlers sob `app/api`. O primeiro bloqueio reportado é `/api/correspondences`, seguido por `/api/research/artifacts`. Ambos declaram `runtime = 'nodejs'`, leem Request/query string e exigem autorização Bearer por token privado. O inventário mostra 23 handlers de API de pesquisa/correspondência.

O Day 001 existente também contém experiência interativa Supabase de sessão e gravação. A camada pública Lucidity somente leitura não deve ser confundida com essa experiência.

Não é correto:
- adicionar `force-static` a endpoints que dependem de headers/query;
- congelar respostas de autorização em arquivos estáticos;
- remover endpoints privados;
- ignorar build/typecheck;
- criar backend/endpoint HTTP novo fora do escopo.

## 3. Recomendação de ajuste

Manter `apps/web` e sua funcionalidade privada sem alteração funcional e criar `apps/web-static` como consumidor estático separado, somente leitura. O app novo terá Day 001 estático, painel legado `LEGACY_UNCLASSIFIED`, projeção pública Lucidity V2 com manifesto vazio e zero Records reais. O servidor estático e E2E servirão `apps/web-static/out`.

Proposta:
`docs/architecture/LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_ARCHITECTURE_ADJUSTMENT_V0.1_DRAFT.md`

Ajuste aguarda AS específico. Até aprovação, não iniciar criação de `apps/web-static` nem alterar a arquitetura existente. PR #110 permanece sem merge.

## 4. Estado e limites

- 4B.2-A: lockfile e servidor estático validados; build/export de `apps/web` bloqueado pela incompatibilidade dos Route Handlers.
- 4B.2-B: não iniciada.
- Nenhum Record real publicado; manifesto vazio.
- Sem escrita/revisão/autoridade pela UI, SQLite/Store/Node no browser ou endpoint HTTP novo.
- Sem alteração Record/Event V0.3, Store, Bridge/Telemetry, migração V1, dual-write, rollout ou Etapa 5.
- Etapa 5 continua NÃO AUTORIZADA.
