# Day 001 — Reconciliação do baseline Golden após ativação do CI

**Tipo:** diagnóstico técnico e editorial baseado em evidências do repositório  
**Base:** `main` em `9d7f4be7a810a984f63bbbd814660885213c4c4e`  
**Workflow:** `.github/workflows/day001-golden-validation.yml`  
**Execução pós-merge:** [run 3 — Day 001 Golden validation](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50490106735)  
**Resultado:** 5 validadores passaram; 6 falharam.  
**Status do produto:** Day 001 não declarado pronto; este documento não altera cânone, contrato, áudio, assets ou banco.

## 1. Resultado observado

A execução pós-merge no commit `9d7f4be7a810a984f63bbbd814660885213c4c4e` executou os 11 validadores previstos:

| Validador | Resultado | Diagnóstico inicial |
|---|---|---|
| `validate-day001-contract.mjs` | FAIL | Evidence schema usa SHA legado; regra Theta/432 espera diferença nula, divergente da decisão experimental aprovada. |
| `validate-day001-renderer.mjs` | PASS | Sem falha observada nesta execução. |
| `validate-day001-canon-resolver.mjs` | PASS | Resolveu 705 palavras e 11 blocos referenciados. |
| `validate-practice-contract.mjs` | PASS | Sem falha observada nesta execução. |
| `validate-day001-completion-service.mjs` | FAIL | Serviço e contratos RPC usam SHA legado, diferente do Quest atual. |
| `validate-completion-backend-v2.mjs` | PASS | Contrato da migração aplicada permaneceu consistente com o próprio baseline da migração. |
| `validate-day001-visual-contract.mjs` | PASS | Contrato visual passou. |
| `validate-day001-assets.mjs` | FAIL | SHA-256 calculado para o SVG Dai Koo Myo diverge do valor esperado; o Git blob SHA do arquivo coincide com o SHA1 registrado no manifesto. |
| `validate-day001-editorial.mjs` | FAIL | Validador ainda espera escrita da alteração vocal pendente e SHA da fonte antiga. |
| `validate-day001-quest-pack.mjs` | FAIL | Validador espera SHA, estado de áudio, bloqueadores e reconciliação editorial anteriores. |
| `validate-day001-runtime-integration.mjs` | FAIL | Busca literal `voiceRecorded: false`; Web escreve `voiceRecorded:false` sem espaço, embora o campo esteja presente. |

O log integral do job é a fonte do resultado; o resumo acima não transforma falha de validador em falha comprovada de runtime.

## 2. SHA canônico — divergência de maior prioridade

A fonte operacional atual é:

- Caminho: `canon/capitulo-01-kether/dia-001.md`
- Git blob SHA1: `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366`
- Contagem do núcleo: 705 palavras
- A fonte contém a alteração vocal aprovada de 26 palavras.

O PR #22 foi integrado em `83469b19f9a44d5ae9fd1c9de2a854bb586bcc2e`. Seu registro declara que a alteração foi aplicada à fonte operacional, com os artefatos canônicos, projeção runtime, Quest binding, reconciliação editorial e checksum index sincronizados.

A fonte atual, o Quest `day-001.quest.json`, o runtime Web `day001-canon-runtime.ts`, o gate Mobile e o checksum index apontam para `6d307a90...`.

Entretanto, os seguintes artefatos ainda apontam para o SHA anterior `a01d13b43cbddb92236fc1e3b6c2a7e140d87d29`:

- `day-001.evidence.schema.json`;
- `day-001.completion.service.json`;
- `day-001.completion.rpc.request.schema.json`;
- `day-001.completion.rpc.response.schema.json`;
- seed de `hnk_private.completion_contract_registry` na migração `20260908011647_day001_completion_contract_v2.sql`.

O mesmo SHA antigo aparece na referência de proveniência do repositório histórico somente leitura. Essa referência histórica não deve ser confundida com a fonte operacional atual.

### Implicação

A migração V2 insere o SHA antigo no registro do contrato. A implementação SQL compara o SHA recebido com o SHA do registro de contrato e também com `public.codex_days.source_sha`. O runtime atual envia/espera o SHA novo.

Isso representa uma **inconsistência de contrato potencialmente impeditiva para a conclusão V2**, não apenas um falso positivo de CI. A auditoria de código não comprova o valor atualmente implantado no banco.

### Ação exigida antes de qualquer correção

1. Inspecionar todas as migrações posteriores e confirmar se há atualização idempotente do registro do contrato e da linha canônica.
2. Consultar o banco de QA para verificar exatamente uma linha canônica do Dia 001 e o registro ativo do contrato V2.
3. Preparar migração corretiva aditiva e idempotente, com precondições explícitas e falha segura diante de SHA inesperado.
4. Atualizar evidence schema, service profile e schemas RPC para o SHA operacional, preservando o histórico do SHA anterior como proveniência.
5. Executar smoke SQL, casos de sucesso, SHA obsoleto, replay/idempotência, sessão divergente e concorrência em banco de QA.
6. Não revogar o RPC legado até cumprir o gate já registrado de cutover Web/Expo e E2E de replay/concorrência.

Nenhuma migração corretiva ou escrita em banco é feita por este documento.

## 3. Áudio Theta/432 — validador incompatível com decisão aprovada

O PR #23 foi integrado em `249d99002d82ff5cf0715077e05cd70b95d020f4` e registra:

- preservar o mapeamento de produto HNK 432/438 Hz, diferença de 6 Hz;
- não atribuir essa diferença ao texto canônico;
- manter Theta/432 como experimental;
- manter `production_enabled: false` e `included_in_release_payload: false`;
- manter o operador ritual independente de 528 Hz ativo;
- manter o bloqueador `AUDIO-001-THETA-432-VALIDATION` até QA técnico.

O Quest e o manifesto de áudio atuais refletem essa decisão. O validador de contrato, porém, exige `binaural_difference_hz === null`; o validador do Quest Pack exige perfil `PUBLISHED`, versão de manifesto anterior, ausência de bloqueador de áudio e estado de áudio resolvido.

**Correção apropriada:** atualizar as expectativas dos validadores para a decisão aprovada do PR #23. Não publicar o perfil, não remover o bloqueador e não alterar 432/438 para satisfazer o CI.

## 4. Alteração vocal — validador editorial desatualizado

O PR #22 aplicou a substituição aprovada na fonte operacional e sincronizou a reconciliação editorial. O estado atual é aplicado/verificado, não “source write pending”.

O validador editorial ainda exige:

- SHA da fonte histórica;
- estado `CANONICAL_AMENDMENT_PREPARED_SOURCE_WRITE_PENDING`;
- bloqueador vocal ativo até escrita da fonte.

Essas expectativas antecedem a migração canônica e a alteração aprovada. Devem ser atualizadas para a fonte operacional atual e para o estado sincronizado, sem reabrir a decisão editorial já aprovada.

## 5. Asset Dai Koo Myo — não sobrescrever

O validador reporta divergência SHA-256 para `assets/canonical/kether/dai-koo-myo-usui-hnk-master-v1.svg`.

A identidade Git do arquivo foi verificada:
- blob atual: `973ed0e6da0bc1d48990970a9e10d7e811dc785c`;
- blob declarado no asset manifest: o mesmo SHA1.

O manifesto e o validador também declaram o mesmo SHA-256 esperado, mas a execução calcula valor diferente. A igualdade do Git blob SHA1 prova que o arquivo corresponde à versão identificada no manifesto; não resolve a divergência independente de SHA-256.

**Ação:** recalcular SHA-256 dos bytes exatos em ambiente de checkout, revisar proveniência e o registro de migração do asset; então corrigir o hash declarado ou restaurar os bytes aprovados, conforme a evidência. Não substituir, redesenhar ou regenerar o símbolo Dai Koo Myo.

## 6. Runtime — provável falso negativo textual

O validador procura a substring literal `voiceRecorded: false` nos dois shells.

- Mobile contém `voiceRecorded: false`.
- Web contém `voiceRecorded:false`.

Ambos os shells incluem o campo com valor booleano falso no payload de conclusão. A busca literal falha apenas por diferença de formatação no Web.

**Correção:** trocar a busca textual por verificação sintática/regex tolerante a espaços, ou teste AST focado no objeto de evidência. Não modificar o payload Web para satisfazer uma comparação frágil.

## 7. Atualização de infraestrutura CI necessária

O workflow recém-integrado executa a suíte em mudanças do Dia 001, mas seu filtro de caminhos deve incluir explicitamente:

- `apps/mobile/src/features/kether/**`;
- `apps/mobile/src/features/auth/**` somente quando uma alteração afetar a sessão/gate usado pelo Dia 001.

O script `validate-day001-golden.mjs` informa que a verificação da fonte canônica bruta foi ignorada quando `HNK_DAY001_CANON_SOURCE` não está definido. O workflow deve executar explicitamente `verify-day001-canon-source.mjs` contra o arquivo canônico versionado ou definir a variável para esse caminho, sem segredo.

## 8. Ordem segura de resolução

1. **P0 — Contrato de SHA e banco:** confirmar QA e preparar migração corretiva; não mascarar o conflito.
2. **P0 — Reconciliar validadores editoriais e de áudio:** refletir os PRs #22 e #23 já integrados.
3. **P0 — Verificar asset Dai Koo Myo:** hash dos bytes versus Git blob e proveniência.
4. **P0 — Corrigir o teste textual do payload vocal:** teste sem dependência de espaçamento.
5. **CI — Completar gatilhos Mobile e verificação de fonte bruta.**
6. Reexecutar a suíte completa e registrar cada falha remanescente.
7. Depois, executar smoke SQL em QA e E2E Web/Expo; CI verde isoladamente não encerra P0-05.

## 9. Limites deste diagnóstico

- A execução de CI foi real e falhou no commit indicado.
- As comparações de arquivos foram estáticas no repositório.
- O estado implantado de Supabase, as linhas reais do banco, RLS em execução, deploy Web, dispositivos e tráfego não foram consultados.
- A divergência do SHA do registro SQL é risco derivado do seed versionado e da lógica de comparação; requer confirmação em QA antes de afirmar que o banco implantado está quebrado.
- Nenhum texto canônico, decisão editorial, áudio, asset, dado de usuário ou banco foi alterado.
- O P0-05 permanece **PARCIAL**; o P0-02 permanece bloqueado por QA técnico de áudio; o P0-04 permanece parcial e independente da Vercel.

## 10. Referências internas

- PR #22 — fonte operacional e alteração vocal aprovada: https://github.com/bibliahnkmav/codex-hnk-project/pull/22
- PR #23 — Theta/432 experimental: https://github.com/bibliahnkmav/codex-hnk-project/pull/23
- PR #24 — gate ativo da fonte canônica: https://github.com/bibliahnkmav/codex-hnk-project/pull/24
- PR #35 — workflow Golden CI: https://github.com/bibliahnkmav/codex-hnk-project/pull/35
- CI pós-merge: https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50490106735
