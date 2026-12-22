# CHAT-035 — Proposta de autorização da Etapa 2 Lucidity V2

- **Data:** 2026-12-22
- **Elemento CODEX:** Lucidity V2 — Etapa 2: tipos públicos e núcleo Record/Event
- **Solicitação do proprietário:** `AS` à recomendação de preparar proposta específica da Etapa 2, sem implementação automática.
- **Estado:** PROPOSTA DOCUMENTAL PUBLICADA — AGUARDA DECISÃO SOBRE IMPLEMENTAÇÃO
- **Base normativa:** DEC-2026-12-22-011
- **Pré-requisito:** Etapa 1 concluída, 21 testes V2 aprovados.

## 1. Contexto

A Etapa 1 validou formalmente os schemas Record/Event V0.3 com JSON Schema Draft 2020-12, fixtures positivas/negativas e resolução Event→Record. O relatório registra 21 testes V2 aprovados e duas falhas informativas na suíte legada V1, mantida separada e sem alterações.

O proprietário respondeu AS à recomendação de preparar a proposta da Etapa 2. A aprovação foi interpretada no escopo exato: elaborar e publicar a proposta, não iniciar código.

## 2. Trabalho realizado

Foi criada a proposta:

- `docs/architecture/LUCIDITY_V2_STAGE2_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`

O documento define:
- tipos públicos Record/Event V2 alinhados aos schemas normativos;
- enums fechados e estruturas condicionais;
- funções explícitas de parsing e validação no núcleo do pacote;
- erros estruturados e ausência de mutação/promoção silenciosa;
- testes de fixtures e condicionais críticas;
- verificação de tipos, exports V2 e CI isolado;
- preservação da superfície e dos testes V1;
- critérios de aceite, arquivos candidatos e salvaguardas.

Plano Lucidity V2 atualizado para registrar a proposta. Índice Central atualizado para apontar o novo artefato.

## 3. Limites preservados

A proposta não autoriza:
- alteração dos schemas normativos V0.3;
- modificação ou reinterpretação de V1;
- registry transacional, event store ou invariantes globais operacionais;
- Bridge, Telemetry, APIs, UI ou consumidores;
- migração, escrita dupla, rollout ou desativação V1;
- correção incidental das duas falhas informativas V1.

Etapas 3–5 continuam não autorizadas. F-01 permanece aberto até comprovação de conformidade entre contrato, runtime e consumidores.

## 4. Próximo gate

O proprietário deve decidir se autoriza a implementação delimitada da Etapa 2 conforme a seção 8 da proposta. Até essa decisão, o estado é documental e nenhuma implementação da Etapa 2 deve começar.
