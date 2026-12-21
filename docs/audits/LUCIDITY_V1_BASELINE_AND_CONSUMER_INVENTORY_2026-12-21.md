# Lucidity V1 — Revalidação de baseline e inventário inicial de consumidores

- **Data:** 2026-12-21
- **Branch:** `main`
- **HEAD consultado:** `72b634cb12e4a8a76a1f8aae15c325b998541278`
- **Árvore Git:** `c1323b4b22ef6c5969a37c0293efb90b7c9b7c17`
- **Estado:** INSPEÇÃO DOCUMENTAL/ESTÁTICA CONCLUÍDA NO ESCOPO LISTADO; INVENTÁRIO GLOBAL DE CONSUMIDORES INCOMPLETO
- **Autoridade:** DEC-2026-12-21-009
- **Limite:** nenhuma alteração de código, schema, runtime, tipo, API ou dado.

## 1. Objetivo e método

Revalidar os artefatos Lucidity V1 no HEAD atual e identificar dependências/consumidores observáveis antes de fechar a proposta normativa V2.

A árvore recursiva foi obtida pela API Git Trees, sem truncamento, com 3.342 entradas. Foram localizados os caminhos Lucidity listados abaixo. Os arquivos relevantes foram recuperados individualmente por GitHub Contents API. A consulta GitHub Code Search para `@hnk/lucidity-contract` retornou zero resultados com `incomplete_results=true`; portanto, não é evidência de ausência e não permite declarar inventário global exaustivo.

## 2. Artefatos V1 localizados e verificados

### Contrato
- `packages/lucidity-contract/lucidity-record-v1.schema.json`
- `packages/lucidity-contract/src/index.mjs`
- `packages/lucidity-contract/src/index.test.mjs`
- `packages/lucidity-contract/README.md`
- `packages/lucidity-contract/package.json`
- `packages/lucidity-contract/examples/unresolved-hypothesis.json`

### Integração e telemetria
- `packages/lucidity-bridge/package.json`
- `packages/lucidity-bridge/src/index.mjs`
- `packages/lucidity-bridge/src/index.test.mjs`
- `packages/lucidity-bridge/test/l2-integration.test.mjs`
- `packages/lucidity-bridge/test/l3-telemetry.test.mjs`
- `packages/lucidity-telemetry/package.json`
- `packages/lucidity-telemetry/src/index.mjs`
- `packages/lucidity-telemetry/src/index.test.mjs`

### Integração visual e validação
- `apps/web/app/day-001/LucidityPanel.tsx`
- `apps/web/app/day-001/lucidity-panel.module.css`
- `scripts/validate-hnk-lucidity-contract-v1.mjs`

### Documentação
- `docs/architecture/CODEX_LUCIDITY_INTEGRATION_V1.md`
- `docs/architecture/CODEX_LUCIDITY_L2_BRIDGE_V1.md`

## 3. Achado atualizado — F-01 não pode ser considerado resolvido no ecossistema

A comparação isolada schema ↔ implementação do pacote `lucidity-contract` no HEAD consultado mostra uma situação diferente da descrita na auditoria T04:

- o schema V1 exige o modelo documental `id/kind/statement/status/provenance/epistemic/audit`;
- o runtime atual `assertLucidityRecord()` exige esse mesmo modelo e rejeita propriedades desconhecidas no objeto raiz;
- `createLucidityRecord(input)` clona, valida e congela superficialmente o registro;
- os testes próprios do pacote usam o modelo documental.

Assim, no pacote isolado, a divergência schema ↔ runtime apontada no relatório T04 aparenta ter sido parcialmente corrigida após a fotografia original. Contudo, o ecossistema ainda contém consumidores/integrações presos ao formato runtime anterior `subjectId/state/axes/*Refs`. A divergência foi deslocada para as fronteiras entre pacotes, e o F-01 permanece aberto em escopo sistêmico.

### 3.1 Incompatibilidade no Lucidity Bridge

`packages/lucidity-bridge/src/index.mjs` importa `assertLucidityRecord` e `createLucidityRecord` do contrato atual, mas constrói registros com `subjectId`, `subjectType`, `state`, `axes`, `sourceRefs`, `evidenceRefs`, `reviewRefs`, `canonRefs` e proveniência de bridge.

O runtime atual do contrato rejeita propriedades desconhecidas no objeto raiz e exige `id`, `kind`, `statement`, `status`, `provenance`, `epistemic` e `audit`. Portanto, a saída atual do bridge não satisfaz a função de validação importada. Não é seguro declarar o L2 funcional sem executar e corrigir os gates.

### 3.2 Incompatibilidade na telemetria

`packages/lucidity-telemetry/src/index.mjs` valida `from` e `to` com o contrato atual, mas depois lê `subjectId` e `state`. Os testes da telemetria constroem registros com o formato antigo e esperam estados `HYPOTHESIS/EVIDENCE_ATTACHED/REVIEWED/CANON_APPROVED`. Esses objetos não atendem ao contrato atual que exige o modelo documental V1.

### 3.3 Testes de integração do bridge desalinhados com exports atuais

`packages/lucidity-bridge/src/index.mjs` exporta:
- `bridgeClaimDossierToLucidity`;
- `bridgeHumanReviewToLucidity`;
- `attachExplicitCanonDecision`;
- funções de transição.

Entretanto, `packages/lucidity-bridge/test/l2-integration.test.mjs` importa `lucidityFromClaimDossier`, `lucidityFromHumanReview` e `approveLucidityCanon`. Os nomes importados não aparecem entre os exports do arquivo de implementação inspecionado. O teste também espera o modelo `state/subjectId`.

### 3.4 Testes unitários do bridge

`packages/lucidity-bridge/src/index.test.mjs` usa `createLucidityRecord()` com `subjectId/state`, sem os campos obrigatórios do schema V1 atual. Esses fixtures estão desalinhados com o contrato importado.

## 4. Inventário inicial de consumidores e superfícies

| Superfície | Dependência/uso observado | Estado da compatibilidade |
|---|---|---|
| `lucidity-bridge` | depende do contrato e produz/consome modelo antigo | INCOMPATÍVEL com o contrato atual, por inspeção estática |
| `lucidity-telemetry` | depende do contrato; lê `subjectId/state` | INCOMPATÍVEL com o modelo atual, por inspeção estática |
| testes do bridge | esperam exports antigos e `state/subjectId` | DESALINHADOS com implementação atual |
| testes de telemetria | fixtures usam formato antigo | DESALINHADOS com contrato atual |
| `LucidityPanel.tsx` | componente visual tipado apenas para `LEGACY_UNCLASSIFIED` | superfície visual limitada; não demonstra integração com registro |
| `validate-hnk-lucidity-contract-v1.mjs` | lê schema e fixture; valida manualmente parte das regras | validador próprio parcial; não equivale a execução integral de JSON Schema 2020-12 |
| docs L1/L2 | descrevem estados e contrato do modelo anterior | documentação requer reconciliação com contrato documental atual |

**Cobertura:** inventário confirmado de consumidores diretos nos arquivos acima. Ainda não foi possível provar que esses sejam todos os consumidores em todo o monorepo. A busca de código retornou `incomplete_results=true`, e não houve varredura textual dos 3.342 caminhos.

## 5. Outras observações de contrato

1. O schema usa JSON Schema Draft 2020-12, mas o script `validate-hnk-lucidity-contract-v1.mjs` implementa validação manual parcial. Não deve ser descrito como validador integral do padrão.
2. O script de validação não cobre integralmente todos os objetos opcionais e condicionais do schema, incluindo a totalidade das regras de `review`, `canonDecision` e `allOf`.
3. `assertLucidityRecord()` é uma implementação manual; deve ser testada por equivalência contra o schema real, e não considerada equivalente por declaração.
4. O `Object.freeze` aplicado por `createLucidityRecord()` é superficial; objetos aninhados não são congelados recursivamente.
5. O pacote do contrato declara apenas o teste Node próprio; não foi executado nenhum teste nesta inspeção.
6. O bridge depende de múltiplos pacotes de domínio e telemetria; o inventário de consumidores precisa considerar contratos de claim dossier, evidence review gate, evidence synthesis e replication registry.
7. A documentação L1 descreve `subject identity/type`, `epistemic state` e eixos; README/schema/runtime atuais descrevem `id/kind/statement/status` e epistemologia textual. Essa divergência semântica exige decisão V2, não simples renomeação.

## 6. Implicações para a Lucidity V2

A V2 deverá resolver dois níveis, não apenas o F-01 original:

- **Contrato do registro:** modelo documental, identidade, sujeito, kind/type, statement, status/estado, epistemologia, proveniência, referências, auditoria, revisão e decisão canônica.
- **Contrato de integração:** formato que bridge, telemetry, APIs, UI, fixtures e consumidores trocam, com adaptação explícita e versão declarada.

A especificação deverá separar estado epistemológico, estado de revisão, estado canônico e ciclo de vida do registro. Não se deve fundir esses conceitos em um único campo `status/state` sem semântica inequívoca.

A migração V1→V2 deve reconhecer ao menos duas famílias históricas presentes no repositório:
1. modelo documental `id/kind/statement/status/provenance/epistemic/audit`;
2. modelo operacional legado `subjectId/subjectType/state/axes/*Refs`.

Não se deve presumir que os dois modelos representem os mesmos registros nem criar correspondências automáticas sem matriz campo a campo.

## 7. Gates e testes ainda não executados

Não foram executados:
- `pnpm --filter @hnk/lucidity-contract test`;
- `pnpm --filter @hnk/lucidity-bridge test`;
- `pnpm --filter @hnk/lucidity-telemetry test`;
- validador raiz Lucidity;
- build, typecheck, CI ou E2E.

As incompatibilidades acima são conclusões de inspeção estática, não resultados de execução. A execução deverá ser feita em ambiente com dependências instaladas e registrada por commit/log.

## 8. Conclusão da Fase A

A Fase A está **CONCLUÍDA PARCIALMENTE, COM COBERTURA E LACUNAS DECLARADAS**: os principais artefatos e consumidores Lucidity conhecidos foram localizados e comparados no HEAD informado. O contrato isolado atual segue o schema documental V1, mas bridge, telemetria, testes e documentação mantêm o modelo operacional anterior. O F-01 continua bloqueador sistêmico.

Próxima entrega: elaborar a proposta normativa V2, o modelo conceitual unificado e a matriz campo a campo das duas famílias V1, incluindo estratégia de compatibilidade e testes de conformidade. A proposta deverá ser submetida ao proprietário antes de qualquer implementação.
