# Lucidity V2 — Proposta de autorização de implementação por componentes V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA — AGUARDA DECISÃO DO PROPRIETÁRIO
- **Base normativa:** DEC-2026-12-22-011
- **Contrato:** Lucidity V2 Record/Event V0.3
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Objetivo

Submeter uma autorização incremental para iniciar a implementação da Lucidity V2 sem alterar, substituir ou interromper a V1. A proposta começa pelo núcleo contratual Record/Event e pela validação formal dos schemas normativos Draft 2020-12.

A aprovação normativa da V0.3 não é tratada como autorização de código. Esta proposta separa os componentes e os gates para que cada avanço seja verificável e reversível.

## 2. Recomendação executiva

**Recomenda-se autorizar somente a Etapa 1**, descrita abaixo: criar a validação formal dos schemas Record/Event V0.3, fixtures positivas e negativas e testes automatizados do contrato, mantendo os schemas normativos inalterados salvo correção formal submetida à decisão do proprietário.

As etapas seguintes ficam planejadas, mas não autorizadas por esta proposta inicial. Cada uma exigirá apresentação de escopo, evidências e gate próprio.

## 3. Etapas propostas

### Etapa 1 — Validação formal do contrato Record/Event

**Escopo solicitado para autorização inicial:**
- identificar e fixar uma implementação de validador compatível com JSON Schema Draft 2020-12, considerando as dependências já existentes no repositório;
- validar formalmente os schemas Record V0.3 e Event V0.3;
- criar fixtures mínimas válidas e inválidas para campos obrigatórios, enums e condicionais documentados;
- testar referências internas entre Event e Record e os casos condicionais previstos nos schemas;
- registrar comandos reproduzíveis, versão do validador e resultados;
- adicionar testes automatizados isolados ao pacote `packages/lucidity-contract`, respeitando a estrutura real existente.

**Fora do escopo:** alterar a semântica normativa, implementar runtime, criar migração, modificar V1 ou declarar conformidade de consumidores.

**Critérios de aceite:**
1. ambos os schemas passam pela validação formal Draft 2020-12;
2. fixtures positivas são aceitas e negativas são rejeitadas pelos motivos esperados;
3. referências e condicionais cobertas têm testes explícitos;
4. execução é reproduzível por comando documentado;
5. nenhuma mudança de V1 ou de dados históricos ocorre;
6. relatório registra cobertura, limitações e eventuais defeitos encontrados.

Se um defeito exigir mudança no contrato normativo, a implementação deve parar nesse ponto e apresentar proposta de correção para aprovação; não corrigir a norma silenciosamente.

### Etapa 2 — Núcleo de tipos e validação Record/Event

**Planejada; não solicitada para autorização nesta rodada.**
- implementar tipos públicos alinhados aos schemas;
- oferecer parsing/serialização e validação de Records e Events;
- preservar enums fechados e distinções semânticas da V0.3;
- impedir que tipos permissivos reintroduzam `| string` onde o contrato define vocabulário fechado;
- criar testes unitários e de conformidade schema↔tipos.

Gate: aprovação dos resultados da Etapa 1 e autorização específica da Etapa 2.

### Etapa 3 — Invariantes operacionais e event store

**Planejada; não solicitada para autorização nesta rodada.**
- identidade imutável e registry transacional de IDs;
- sequência, digests, changeSet e regras de append-only;
- idempotência, replay, snapshots e checkpoints;
- testes de concorrência, integridade e recuperação.

As regras globais que não podem ser expressas pelo JSON Schema deverão ser verificadas no runtime, sem atribuir ao schema garantias que ele não oferece.

Gate: especificação operacional detalhada, estratégia de persistência e autorização específica.

### Etapa 4 — Integração com runtime, Bridge, Telemetry e consumidores

**Planejada; não solicitada para autorização nesta rodada.**
- inventariar e tratar cada consumidor com evidência no HEAD;
- implementar adaptadores V2 sem reinterpretar payloads V1;
- separar explicitamente leitura e escrita V1/V2;
- executar testes de contrato em cada fronteira;
- manter V1 funcional durante coexistência.

Gate: mapa de consumidores atualizado, plano de compatibilidade e autorização específica por conjunto de componentes.

### Etapa 5 — Migração e rollout

**Fora da autorização proposta.**
- concluir matriz executável V1→V2 e regras de quarentena;
- provar preservação de originais, rastreabilidade, determinismo e idempotência;
- definir backup, rollback, observabilidade e critérios de interrupção;
- submeter plano e autorização próprios antes de qualquer migração real, escrita dupla, rollout ou desativação V1.

## 4. Salvaguardas obrigatórias

- V1 permanece preservada e operacional; nenhum arquivo, registro ou comportamento V1 será removido ou reinterpretado.
- A Etapa 1 não altera os três artefatos normativos V0.3.
- Não há migração, escrita dupla, alteração de dados, rollout ou desativação.
- Não há promoção automática de registros, decisões ou estados de autoridade.
- Toda alteração deve ser limitada ao escopo autorizado, rastreável por commit e acompanhada de testes e relatório.
- Achados que impliquem mudança normativa retornam ao proprietário antes de qualquer alteração do contrato.
- O app consumidor não é pré-requisito para o avanço do repositório.

## 5. Impacto e risco da autorização inicial

A Etapa 1 tem impacto restrito ao pacote contratual e à infraestrutura de teste necessária para validar os schemas. O principal risco é descobrir incompatibilidades entre os schemas e o meta-schema/validador Draft 2020-12, ou condicionais cuja intenção precise ser esclarecida. Esses achados serão relatados; não serão resolvidos por alteração normativa implícita.

A seleção de ferramenta deve considerar dependências e padrões já presentes no repositório, evitando introduzir stack paralela sem necessidade.

## 6. Texto de autorização submetido ao proprietário

> **Proposta de decisão — AUTORIZAR ETAPA 1:** autorizo a implementação da validação formal JSON Schema Draft 2020-12 dos schemas Lucidity V2 Record/Event V0.3, incluindo escolha justificada do validador compatível com o repositório, fixtures positivas e negativas, testes automatizados isolados no pacote `packages/lucidity-contract`, comandos reproduzíveis e relatório de resultados. Esta autorização não permite alterar os schemas normativos, modificar Lucidity V1, implementar runtime/tipos/Bridge/Telemetry/APIs/UI/consumidores, migrar dados, habilitar escrita dupla, executar rollout ou desativar V1. Qualquer correção normativa ou avanço para as Etapas 2–5 exige nova submissão e autorização explícita.

## 7. Decisão pendente

- **Etapa 1:** aguarda autorização explícita.
- **Etapas 2–5:** planejamento apenas; não autorizadas.
- **Contrato V0.3:** aprovado normativamente pela DEC-011.
- **F-01:** permanece aberto até implementação e comprovação de conformidade entre contrato, runtime e consumidores.

