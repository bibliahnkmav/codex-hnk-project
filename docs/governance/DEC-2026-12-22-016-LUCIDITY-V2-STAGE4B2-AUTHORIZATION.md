# DEC-2026-12-22-016 — Autorização da Etapa 4B.2 Lucidity V2

- **Data:** 2026-12-22
- **Decisor:** proprietário do CODEX-HNK
- **Estado:** APROVADA — AUTORIZAÇÃO DE IMPLEMENTAÇÃO
- **Base:** proposta `docs/architecture/LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`
- **Etapa anterior:** 4B.1 concluída pelo PR #107.

## 1. Decisão

A resposta explícita do proprietário — “AUTORIZO TODAS AS RECOMENDAÇÕES” — aprova as recomendações da proposta específica da Etapa 4B.2. Fica autorizada a implementação integral dos blocos 4B.2-A e 4B.2-B, sequencialmente, conforme a proposta V0.1 e os limites deste documento.

## 2. Escopo autorizado

### 4B.2-A — pipeline reproduzível
1. Gerar, revisar, validar e versionar lockfile completo para os projetos do workspace.
2. Demonstrar `pnpm install --frozen-lockfile` em runner limpo.
3. Ajustar workflow Day 001 para build/export estático e servir o diretório exportado, preservando `output: 'export'`, `basePath` e `trailingSlash`.
4. Validar o E2E de base antes da integração funcional Lucidity.

### 4B.2-B — consumidor estático Lucidity V2
1. Integrar exclusivamente a Read API browser-safe da Etapa 4B.1.
2. Validar schema público oficial Draft 2020-12 e digest antes da apresentação.
3. Usar projeção pública inicial válida com manifesto vazio e zero Records reais.
4. Integrar ao painel Day 001 sem remover ou reinterpretar o legado `LEGACY_UNCLASSIFIED`.
5. Distinguir legado, revisão, autoridade, publicação, ciclo de vida, origem e integridade; campos ausentes nunca serão inferidos.
6. Implementar estados vazios, válidos e falhas seguras.
7. Executar testes, typecheck, build/export, E2E, documentação e CI.

## 3. Restrições vinculantes

- Nenhum Record real será publicado nesta etapa.
- O manifesto de publicação permanece vazio; qualquer inclusão de Record real exige decisão humana independente e explícita, conforme DEC-015.
- Nenhuma escrita, revisão, decisão de autoridade, aprovação canônica, revogação ou edição de manifesto pela UI.
- Nenhum SQLite, Store, módulo Node ou exportador Node-only no bundle/browser.
- Nenhum endpoint HTTP, backend ou serviço externo.
- Record/Event V0.3, Store, Bridge e Telemetry permanecem inalterados.
- Nenhuma migração V1, dual-write, rollout ou desativação V1.
- Nenhum outro projeto, painel ou repositório será alterado.
- O app continua consumidor estático; contratos, dados e decisões permanecem no GitHub.

## 4. Limites de interpretação

“Todas as recomendações” refere-se às recomendações da proposta específica 4B.2. Não amplia a autorização para Etapa 5, publicação de Records reais ou qualquer item expressamente reservado a decisão própria.

## 5. Critérios de conclusão

A etapa somente será declarada concluída após:
- lockfile completo versionado e instalação congelada dos projetos do workspace validada;
- export estático servido corretamente com basePath/trailingSlash;
- integração browser-safe sem dependências Node/SQLite no bundle;
- schema e digest validados com falha fechada;
- projeção inicial vazia, sem Records reais;
- legado Day 001 preservado como `LEGACY_UNCLASSIFIED`;
- testes, typecheck, build/export e E2E aprovados;
- PR integrado à main e CI pós-merge verificado;
- relatório, plano, índice central e histórico de chat atualizados.

## 6. Estado de outras etapas

- Etapa 4B.1: concluída.
- Etapa 4B.2: autorizada por esta decisão.
- Etapa 5: NÃO AUTORIZADA.
- F-01: permanece aberto até evidência de conformidade sistêmica e dos consumidores.

