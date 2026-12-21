# CHAT-016 — Revisão do roadmap e encaminhamento da T04

- **Data:** 2026-12-21
- **Projeto:** CODEX-HNK
- **Estado:** REVISÃO DOCUMENTAL CONCLUÍDA; DECISÃO DO PROPRIETÁRIO PENDENTE
- **Base:** roadmap aprovado das dez tarefas, relatório de auditoria T04 e M6 aprovada.

## 1. Autorização recebida

O proprietário enviou `asas`, interpretado contextualmente como `AS`, autorizando apenas a revisão do roadmap e a identificação da próxima etapa autorizável. A autorização foi registrada em CHAT-015.

## 2. Situação do roadmap

- T01: concluída com limites documentados.
- T02: concluída com lacunas documentadas.
- T03: concluída com decisões arquiteturais pendentes.
- T04: auditoria documental concluída; remediações técnicas pendentes.
- T05 a T10: ainda não iniciadas conforme os estados do roadmap consultado.

M2–M6 constituem uma linha metodológica complementar de pesquisa e não substituem a sequência principal das dez tarefas.

## 3. Próxima etapa recomendada

A próxima ação prioritária é um **gate decisório do proprietário para o achado F-01 da T04**, antes de qualquer alteração de código.

O achado F-01 demonstra incompatibilidade entre:
- o JSON Schema Lucidity V1, que exige `id`, `kind`, `statement`, `status`, `provenance`, `epistemic` e `audit`; e
- o runtime V1, que emite `schemaVersion`, `subjectId`, `subjectType`, `state`, `axes` e referências específicas.

Os testes existentes verificam o runtime isoladamente, não a conformidade schema ↔ runtime. A auditoria recomenda decidir qual modelo é normativo, definir estratégia de versionamento, alinhar schema/runtime/tipos/README e acrescentar testes positivos e negativos de conformidade.

## 4. Decisões que permanecem reservadas ao proprietário

1. Qual modelo expressa a intenção normativa de Lucidity: schema documental ou runtime atual?
2. A correção deve ser uma nova versão incompatível (V2) ou substituição formal/depreciação do schema V1, preservando histórico?
3. Qual mapeamento e política de migração devem ser exigidos para consumidores e registros existentes?

Nenhuma alternativa foi escolhida neste registro. Não se deve inferir a decisão a partir da recomendação técnica.

## 5. Sequência técnica condicionada

Após a decisão explícita sobre F-01, a proposta de execução deverá incluir:
1. especificação normativa e plano de migração;
2. implementação coerente em schema, runtime, tipos, README e consumidores;
3. validação runtime contra o contrato escolhido;
4. testes de conformidade positivos e negativos;
5. execução documentada dos testes e gates relevantes;
6. reavaliação dos achados F-02 a F-07, priorizados conforme P1/P2 no relatório T04.

A T04 não deve ser declarada tecnicamente estabilizada sem evidência de remediação e testes. A auditoria documental, por sua vez, permanece concluída.

## 6. Limites

Esta revisão não autoriza alteração de código, schemas, contratos, dados, APIs ou runtime. Não autoriza iniciar T05 nem avançar diretamente para implementação de produto. Não houve execução de testes, build ou E2E nesta revisão. Nenhuma escrita ocorreu nos repositórios Bíblia HNK-MAV ou HNK-KODE.

## 7. Fontes internas

- `docs/governance/ROADMAP_10_TAREFAS_CODEX_HNK_2026-12-21.md`
- `docs/audits/T04_CORE_CANON_AND_CONTRACTS_AUDIT_2026-12-21.md`
- `docs/research/HNK_INTEGRATED_RESEARCH_SYSTEM_V0.1_DRAFT.md`
- `docs/governance/chat-history/CHAT-2026-12-21-015-ROADMAP-REVIEW-AUTHORIZATION.md`

## 8. Estado final

**Revisão do roadmap concluída. Próximo gate recomendado: decisão explícita do proprietário sobre F-01/Lucidity. Execução técnica ainda não autorizada.**
