# CHAT-017 — Aprovação da direção Lucidity V2

- **Data:** 2026-12-21
- **Projeto:** CODEX-HNK
- **Estado:** DECISÃO REGISTRADA; PRÓXIMA ETAPA AUTORIZADA
- **Autoridade:** Proprietário do HNK
- **Base:** CHAT-016 e auditoria T04.

## 1. Manifestação recebida

Após a apresentação das alternativas A, B e C para resolver o achado F-01, o proprietário respondeu `AS`. Em seguida esclareceu expressamente que `AS` também significa seguir com a melhor recomendação.

A manifestação foi interpretada no contexto imediato como aprovação da recomendação C, e não como mera aprovação genérica da etapa.

## 2. Decisão

Foi aprovada a direção **Lucidity V2**, com migração explícita e preservação histórica da V1. A decisão formal está em [DEC-2026-12-21-009](../DEC-2026-12-21-009-LUCIDITY-V2-DIRECTION.md).

## 3. Próxima etapa autorizada

Fica autorizado preparar a especificação/proposta técnica da Lucidity V2 e o plano de migração, incluindo:
- contrato normativo único;
- inventário de consumidores e dependências;
- matriz de correspondência V1→V2;
- tratamento de campos sem correspondência e ambiguidades;
- coexistência e preservação de registros V1;
- validação schema ↔ runtime;
- testes positivos e negativos;
- sequência de implementação e critérios de aceite.

## 4. Limites mantidos

A aprovação da direção e do próximo passo documental não equivale a autorização para implementar. Não foram alterados código, schemas, runtime, tipos, APIs ou dados. Não houve migração de registros, testes, build ou E2E. F-02 a F-07 permanecem pendentes. A T04 continua como auditoria documental concluída, com remediações técnicas pendentes.

Nenhuma escrita foi realizada nos repositórios independentes Bíblia HNK-MAV ou HNK-KODE.

## 5. Resultado

O gate decisório do F-01 foi resolvido quanto à direção arquitetural. A próxima entrega é o plano técnico Lucidity V2 para avaliação, sem antecipar sua implementação.
