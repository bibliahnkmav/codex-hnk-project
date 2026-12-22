# CHAT-2026-12-22-045 — Proposta Lucidity V2 Etapa 4B.2

- **Data:** 2026-12-22
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Etapa:** Lucidity V2 — 4B.2
- **Estado:** PROPOSTA DOCUMENTAL PUBLICADA — AGUARDA AUTORIZAÇÃO ESPECÍFICA
- **Autorização recebida:** AS para preparar a proposta recomendada; não autoriza implementação.
- **Etapa anterior:** 4B.1 concluída pelo PR #107.

## 1. Escopo interpretado do AS

O AS foi dado após a recomendação de preparar a proposta documental da Etapa 4B.2, sem antecipar alterações na UI ou nos consumidores. Portanto, esta execução limita-se a revalidar evidências, formular a proposta e registrar o histórico. Nenhum código, dependência, workflow, lockfile, artefato público ou componente de UI foi alterado.

## 2. Evidências novas revalidadas

### Aplicativo
- `apps/web/next.config.ts`: `output: 'export'`, `trailingSlash: true`, `basePath` configurável.
- `apps/web/package.json`: Next 16.3.3 e React 19.2.3; ainda sem dependência direta `@hnk/lucidity-contract`.
- `next.config.ts`: `@hnk/lucidity-contract` ainda não consta em `transpilePackages`.
- `apps/web/app/day-001/page.tsx`: chama `LucidityPanel state="LEGACY_UNCLASSIFIED"`.
- `apps/web/app/day-001/LucidityPanel.tsx`: identifica Camada de Lucidez V1 e preserva o legado sem classificação retroativa.

### Publicação V2
- PR #107 merged; commit `6ea02cd9a8e1e2b034ffeff6fccd5c51ba846b23`.
- CI Lucidity V2 na main SUCCESS (run 51080644725).
- Read API browser-safe disponível em `@hnk/lucidity-contract/v2-publication`.
- Exportador Node-only disponível em `@hnk/lucidity-contract/v2-publication-exporter`.
- Read API exige validador de schema fornecido pelo consumidor; a proposta inclui fornecer validação Draft 2020-12 real com dependência direta, sem validação manual incompleta.
- Manifesto de exemplo permanece vazio; nenhum Record real foi publicado.

### Lockfile e E2E
- `pnpm-lock.yaml` existe, mas contém somente o importador raiz `.` e resolução da ferramenta pnpm; não representa os 57 projetos do workspace.
- O log do run Day 001 E2E 51080644834 mostra `Scope: all 57 workspace projects` e `ERR_PNPM_NO_LOCKFILE` durante `pnpm install --frozen-lockfile`. A formulação anterior “lockfile ausente” foi corrigida: o arquivo existe, mas é incompleto/inaceitável para instalação congelada.
- `.github/workflows/regenerate-pnpm-lockfile.yml` é diagnóstico e disponibiliza artefato temporário; não valida instalação congelada de todos os projetos nem integra automaticamente o resultado.
- O workflow `.github/workflows/day001-web-e2e.yml` usa `next start`, enquanto o app configura `output: 'export'`. O job atual falha antes de chegar ao build/servidor; a incompatibilidade do servidor ainda não foi testada no CI.

## 3. Proposta publicada

Arquivo:
`docs/architecture/LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`

A proposta divide a execução sequencialmente:
1. **4B.2-A:** regenerar, revisar, validar e versionar lockfile completo; provar instalação congelada; adaptar E2E para servir o diretório exportado estaticamente, preservando `output: 'export'`, `basePath` e `trailingSlash`.
2. **4B.2-B:** adicionar Read API browser-safe ao consumidor; validar schema oficial e digest no build; incluir projeção inicial vazia; integrar Day 001 preservando `LEGACY_UNCLASSIFIED`; cobrir estados válidos/vazios/inválidos; executar typecheck, testes, build/export e E2E.

## 4. Invariantes preservados

- App é consumidor estático; GitHub/repositório mantém contratos e projeções versionadas.
- Nenhum acesso SQLite/Node/Store no browser.
- Nenhum endpoint HTTP ou serviço externo.
- Manifesto inicial vazio; zero Records reais publicados.
- Autoridade, revisão e publicação são dimensões separadas.
- Legado Day 001 permanece `LEGACY_UNCLASSIFIED`; sem conversão retroativa ou inferência.
- Campos ausentes significam não disponibilizados, não estado negativo inferido.
- Nenhuma UI de escrita, revisão, aprovação de cânone ou edição de publicação.

## 5. Fora do escopo e gates

Não autorizado nesta proposta: publicar Records reais, alterar o manifesto para liberá-los, modificar Record/Event V0.3, Store, Bridge/Telemetry, migrar V1, dual-write, rollout, desativar V1, criar API HTTP ou alterar outros projetos.

A Etapa 5 continua não autorizada. F-01 permanece aberto até prova da conformidade sistêmica e dos consumidores.

## 6. Decisão pendente

O AS desta conversa autorizou apenas a elaboração e publicação da proposta. A implementação 4B.2 aguarda uma autorização específica posterior. Nenhuma alteração funcional foi feita nesta execução.
