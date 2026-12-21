# DEC-2026-12-21-009 — Direção de versionamento da Lucidity

- **Data:** 2026-12-21
- **Autoridade:** Proprietário do HNK
- **Estado:** APROVADA
- **Escopo:** decisão arquitetural sobre o achado F-01 da auditoria T04.
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Contexto

A auditoria T04 identificou divergência crítica entre o JSON Schema Lucidity V1 e o runtime Lucidity V1. O schema exige `id`, `kind`, `statement`, `status`, `provenance`, `epistemic` e `audit`; o runtime emite `schemaVersion`, `subjectId`, `subjectType`, `state`, `axes` e referências específicas, além de `provenance`. Os testes existentes cobrem o runtime isoladamente, sem comprovar conformidade com o schema.

## 2. Alternativas consideradas

- **A —** preservar o JSON Schema como contrato normativo e adaptar o runtime.
- **B —** preservar o runtime e formalizar um novo contrato compatível.
- **C —** projetar Lucidity V2, com migração explícita e preservação histórica da V1.

## 3. Decisão do proprietário

O proprietário aprovou a recomendação técnica **C**. A aprovação foi confirmada após esclarecer que `AS` também significa seguir a melhor recomendação apresentada.

**Decisão:** a direção de resolução do F-01 será projetar uma **Lucidity V2**, com contrato normativo único, plano de migração explícito e preservação dos artefatos e registros históricos V1.

## 4. Princípios obrigatórios

1. V1 não será silenciosamente sobrescrita, reescrita ou reinterpretada.
2. A V2 terá especificação normativa única, cobrindo schema, runtime, tipos, documentação e consumidores.
3. O plano deverá mapear os campos e conceitos V1 para V2, identificar dados sem correspondência e declarar perdas, transformações ou ambiguidades.
4. Registros históricos V1 deverão continuar identificáveis e auditáveis; migração não poderá alterar sua proveniência nem simular aprovação retroativa.
5. Compatibilidade, leitura, escrita, validação e migração deverão ser tratadas como capacidades distintas.
6. A V2 deverá incluir validação efetiva schema ↔ runtime e testes positivos e negativos de conformidade.
7. Nenhum dado canônico será promovido ou alterado apenas por efeito da migração.
8. A decisão não resolve automaticamente F-02 a F-07, que permanecem no backlog da T04.

## 5. Próximo passo autorizado

Fica autorizado elaborar a **especificação/proposta técnica Lucidity V2 e o plano de migração**, incluindo inventário de consumidores, matriz de correspondência V1→V2, estratégia de coexistência, critérios de validação e plano de testes.

Esta decisão, por si só, **não autoriza ainda**:
- implementação ou alteração de código;
- substituição de schemas, runtime, tipos, APIs ou dados;
- migração de registros reais;
- alteração de contratos canônicos ou promoção de conteúdo;
- declaração de T04 tecnicamente estabilizada.

A implementação dependerá da apresentação e aprovação do plano técnico detalhado, salvo autorização posterior explícita do proprietário.

## 6. Relação com registros anteriores

Esta decisão resolve as questões 1–3 reservadas ao proprietário no CHAT-016 quanto à direção arquitetural: a V1 será preservada historicamente e a nova linha normativa será V2. O CHAT-016 permanece como registro fiel do estado anterior à decisão.

## 7. Evidência e limites

A decisão se fundamenta no achado F-01 da auditoria `docs/audits/T04_CORE_CANON_AND_CONTRACTS_AUDIT_2026-12-21.md` e na revisão registrada em `docs/governance/chat-history/CHAT-2026-12-21-016-ROADMAP-REVIEW-AND-T04-HANDOFF.md`.

Nenhum teste, build, E2E ou alteração de código foi executado como parte desta decisão.
