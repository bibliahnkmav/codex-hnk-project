# CHAT-2026-12-22-033 — Proposta de autorização de implementação Lucidity V2

- **Data:** 2026-12-22
- **Projeto:** CODEX-HNK
- **Elemento:** Lucidity V2 — implementação incremental
- **Estado:** PROPOSTA PUBLICADA; DECISÃO DO PROPRIETÁRIO PENDENTE

## 1. Contexto

A DEC-2026-12-22-011 aprovou normativamente o contrato documental Lucidity V2 Record/Event V0.3. A decisão separou expressamente aprovação normativa de autorização de implementação, migração e rollout.

Após manifestação **AS** do proprietário para seguir com a recomendação, foi preparada uma proposta de autorização por componentes. O AS desta etapa autorizou preparar a proposta; não foi interpretado como autorização para iniciar código.

## 2. Entrega

Foi elaborada a proposta `LUCIDITY_V2_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`, que recomenda iniciar exclusivamente pela Etapa 1:
- validação formal Draft 2020-12 dos schemas Record/Event;
- fixtures positivas e negativas;
- testes automatizados isolados em `packages/lucidity-contract`;
- comandos reproduzíveis e relatório de resultados.

A proposta condiciona a escolha do validador à inspeção das dependências e padrões já existentes no repositório.

## 3. Limites

A proposta não autoriza:
- alterar os schemas normativos V0.3;
- modificar ou substituir Lucidity V1;
- implementar tipos, runtime, Bridge, Telemetry, APIs, UI ou consumidores;
- migrar dados, habilitar escrita dupla, rollout ou desativação de V1;
- avançar automaticamente às Etapas 2–5.

Se a validação revelar defeito que exija mudança normativa, o trabalho deverá parar e retornar ao proprietário para decisão.

## 4. Estado e próximo gate

- Contrato V0.3: APROVADO NORMATIVAMENTE — DEC-011.
- Proposta de implementação por componentes: PUBLICADA COMO DRAFT.
- Etapa 1: AGUARDA AUTORIZAÇÃO EXPLÍCITA.
- Etapas 2–5: PLANEJADAS, NÃO AUTORIZADAS.
- F-01: permanece aberto até comprovação de conformidade entre contrato, runtime e consumidores.

O próximo passo depende da decisão do proprietário sobre o texto de autorização da Etapa 1.
