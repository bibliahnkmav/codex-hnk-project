# CHAT-018 — Plano inicial de especificação e migração Lucidity V2

- **Data:** 2026-12-21
- **Projeto:** CODEX-HNK
- **Estado:** PLANO DOCUMENTAL RASCUNHADO; BASELINE A REVALIDAR
- **Base decisória:** DEC-2026-12-21-009.

## 1. Continuidade autorizada

Após a aprovação da direção Lucidity V2, foi elaborado o plano inicial de especificação e migração em `docs/architecture/LUCIDITY_V2_DESIGN_AND_MIGRATION_PLAN_V0.1_DRAFT.md`.

## 2. Conteúdo

O plano organiza cinco fases: revalidar baseline/inventariar dependências; definir semântica e contrato V2; construir matriz V1→V2; definir coexistência/migração; especificar validação e testes.

Também explicita preservação V1, migração auditável, ausência de promoção automática, validação schema ↔ runtime e critérios para submissão do plano técnico.

## 3. Limitação de inspeção

A auditoria T04 foi usada como evidência de partida. A tentativa de recuperar diretamente os caminhos de código citados não encontrou os arquivos nos caminhos consultados. Por isso, o plano declara expressamente que a localização e o estado atual dos artefatos precisam ser revalidados no HEAD antes de fechar a especificação. Não se alegou leitura direta atual do código.

## 4. Estado e limites

O documento é DRAFT e não normativo. Nenhum código, schema, tipo, API, dado ou registro foi alterado. Nenhuma migração ou teste foi executado. F-02 a F-07 permanecem pendentes.

## 5. Próxima etapa

Fase A: revalidar o baseline Lucidity V1 diretamente no repositório, identificar caminhos reais, consumidores e dependências, e registrar a cobertura antes de propor o contrato normativo V2.
