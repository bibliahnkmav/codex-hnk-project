# Day 001 — Auditoria pós-PR #51: verificação dos blocos canônicos e escopo da confiança

**Status:** AUDITORIA ESTÁTICA — DOCUMENTAÇÃO  
**Data:** 2026-12-20  
**Base de revisão:** merge do PR #51, commit `ff5b99fb3dbe73510a725b806a62f0a3d3727e9a`  
**Branch de documentação:** derivada do `main` observado em `3c2e46ee96f28c15a780a1ef34dd88bf869680a1`  
**Escopo:** loader Mobile, teste do loader, componente Mobile, fonte canônica e execução pós-merge do workflow.  
**Fora do escopo:** execução local de testes, E2E em dispositivo/navegador, tráfego de rede, Supabase live, auditoria de RLS/permissões e alterações de código/cânone/backend.

## 1. Resultado executivo

O PR #51 foi integrado em `main`. O merge commit registrado é `ff5b99fb3dbe73510a725b806a62f0a3d3727e9a`. O workflow pós-merge `Day 001 Golden validation`, run `50674388366`, concluiu com sucesso; todas as etapas do job também aparecem como concluídas com sucesso.

A revisão do código atual confirma que `fromSupabaseRow()` extrai os nove blocos que alimentam a apresentação Mobile e compara cada bloco recebido com o texto correspondente de `OFFLINE_DAY_001`. Qualquer bloco nulo ou diferente faz o loader rejeitar a linha remota. O teste positivo usa o Markdown canônico real do repositório; o teste negativo altera um trecho do conteúdo mantendo o `source_sha` declarado como canônico e espera fallback para o pacote offline.

**Conclusão sobre F-04 do PR #50:** a lacuna central foi corrigida no escopo dos nove blocos efetivamente apresentados no Mobile. Não há evidência estática, nesta revisão, de que texto remoto alterado nesses blocos seja aceito quando diverge do pacote offline.

**Ressalva de escopo:** a comparação não autentica os bytes integrais de `raw_markdown`, frontmatter, conteúdo fora dos nove blocos nem o valor de `source_commit_sha`. A etiqueta atual `FONTE CANÔNICA VERIFICADA` pode ser entendida de forma mais ampla do que a verificação efetivamente executada. Isso é uma questão de precisão do contrato/rotulagem, não evidência de que os nove blocos sejam aceitos adulterados.

## 2. Evidências inspecionadas

| Artefato | Evidência |
|---|---|
| PR #51 | https://github.com/bibliahnkmav/codex-hnk-project/pull/51 |
| Merge commit #51 | `ff5b99fb3dbe73510a725b806a62f0a3d3727e9a` |
| Loader atual | `apps/mobile/src/features/kether/day001-data.ts`, blob `90182e48bfa2f11015cd6c01254a371dc0b9cd12` |
| Teste atual | `apps/mobile/src/features/kether/day001-data.test.mjs`, blob `7db62d2981d1fa343320bc6b58b661a45b78ff76` |
| Componente Mobile | `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx` |
| Fonte canônica | `canon/capitulo-01-kether/dia-001.md`, blob `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366` |
| Workflow | `.github/workflows/day001-golden-validation.yml` |
| Pós-merge CI | run `50674388366` — SUCCESS |

A revisão de PR registrada não contém submissões de review nem threads inline. Isso é apenas o estado observado no GitHub; não permite inferir motivo ou intenção de qualquer participante.

## 3. Verificação do tratamento de F-04

### F-04 — conteúdo remoto comparado com pacote offline confiável

**Estado:** CORRIGIDO NO CÓDIGO INSPECIONADO.

O loader mantém as barreiras anteriores: `status === 'canon'`, SHA declarado esperado, metadados do Dia e tipo/formato dos campos necessários. Após extrair os blocos, monta duas listas em ordem correspondente:

1. os nove blocos extraídos de `content.raw_markdown`;
2. os nove textos correspondentes de `OFFLINE_DAY_001`.

A expressão de rejeição verifica cada posição e retorna `null` se o bloco recebido for nulo ou não for idêntico ao texto local. O chamador então retorna `OFFLINE_DAY_001`. Assim, o campo `source_sha` deixa de ser tratado isoladamente como prova do texto recebido.

O teste positivo lê `canon/capitulo-01-kether/dia-001.md` como fixture real e espera que o loader aceite a linha como Supabase. Como a aceitação depende da igualdade dos nove blocos com o pacote offline, esse caminho cobre a correspondência integral dos nove blocos usados pelo loader. O teste negativo substitui uma frase canônica por texto alterado, mantém o SHA declarado e espera `source: 'offline-bundle'`.

**Limite da conclusão:** a auditoria confirma a lógica por inspeção e registra o CI bem-sucedido. Não executou independentemente o teste local, não acessou Supabase live e não simulou tráfego real.

## 4. Achado residual

### F-06 — a etiqueta de verificação pode sugerir autenticação mais ampla do que a implementada

**Severidade:** BAIXA — precisão de nomenclatura e contrato  
**Estado:** ABERTO PARA DECISÃO; não bloqueia a correção de F-04.

A comparação é feita sobre os nove blocos extraídos, após o `.trim()` aplicado por `extractBlock()`. O loader não compara o arquivo Markdown completo byte a byte com uma cópia local, não autentica frontmatter ou texto fora desses blocos e não valida criptograficamente `content.source_commit_sha`. Esse campo precisa ser apenas uma string e é devolvido no snapshot; não é comparado com um commit confiável nesta função.

No componente Mobile, `canonicalVerified` é verdadeiro quando a origem é `supabase` e `sourceSha` corresponde ao valor esperado. Como a origem Supabase só é atribuída depois da comparação dos nove blocos, o gate protege os blocos exibidos. Entretanto, o rótulo `FONTE CANÔNICA VERIFICADA` pode ser interpretado como verificação da proveniência do documento inteiro, o que excede o que o cliente demonstrou.

**Recomendação:** escolher explicitamente uma destas alternativas, em trabalho separado:
- manter o comportamento e ajustar a etiqueta para algo delimitado, como “BLOCOS CANÔNICOS VERIFICADOS”; ou
- ampliar o contrato para verificar o conteúdo integral normalizado e a proveniência, usando uma referência confiável independente da própria linha remota.

Não é necessário alterar o cânone para resolver a questão de nomenclatura. Qualquer mudança de código deve passar por PR próprio e autorização própria.

## 5. Robustez do parser e normalização

`extractBlock()` procura o marcador inicial pelo identificador textual, encontra o próximo fechamento e aplica `.trim()`. A comparação exata dos textos extraídos impede que conteúdo diferente nos nove campos apresentados seja aceito. A normalização remove espaços externos dos blocos; portanto, a garantia é igualdade após essa normalização, não igualdade byte a byte do arquivo completo.

A auditoria não identificou, no fluxo atual, um caminho pelo qual conteúdo divergente de um dos nove blocos seja aceito apenas por declarar o SHA esperado. Não foi realizada fuzzing do parser, teste de marcadores duplicados/malformados em larga escala ou validação de limites de tamanho. Esses itens podem ser incluídos em uma futura bateria de testes, sem afirmar que já constituam vulnerabilidade explorável.

## 6. Privacidade, backend e limites operacionais

O escopo do PR #51 foi limitado a:
- `apps/mobile/src/features/kether/day001-data.ts`;
- `apps/mobile/src/features/kether/day001-data.test.mjs`.

A revisão não encontrou mudança no cânone, Web, ADR-002, SQL, schema, RLS, triggers, Vault ou serviço externo como parte do diff do PR #51.

O CI executou:
1. `Verify raw Day 001 canonical source`;
2. `Run Day 001 Golden validation suite`;
3. `Run Day 001 Mobile privacy and parity tests`.

Todas as etapas registradas no run `50674388366` concluíram com sucesso. Isso continua sendo validação automatizada do workflow, não E2E. Não certifica renderização real, comportamento em dispositivo, conectividade, tráfego, políticas de banco, logs ou telemetria.

## 7. Plano de tratamento

1. [x] Confirmar merge do PR #51 e SHA do merge.
2. [x] Conferir CI pós-merge e etapas executadas.
3. [x] Confirmar comparação dos nove blocos contra o pacote offline.
4. [x] Confirmar teste positivo com Markdown canônico real.
5. [x] Confirmar teste negativo com conteúdo alterado e SHA declarado esperado.
6. [x] Confirmar que a fonte canônica permaneceu com o blob SHA registrado.
7. [x] Registrar o limite entre verificação dos blocos exibidos e autenticação integral da fonte.
8. [ ] Decidir se a etiqueta deve ser delimitada ou se a verificação integral será ampliada.
9. [ ] Planejar fuzzing/fixtures para marcadores malformados, duplicados e normalização.
10. [ ] Planejar E2E em navegador/dispositivos e validação operacional autorizada.

## 8. Limites e autorização

Este documento é uma auditoria estática. Não altera código, texto canônico/editorial, ADR, SQL, schema, RLS, triggers, banco remoto, Vault ou serviços externos. Não executa testes novos nem acessa Supabase live.

**Nenhuma implementação ou alteração de cânone é autorizada por esta auditoria.** A decisão sobre F-06 e qualquer correção futura deve ser tratada separadamente.

**Conclusão final:** F-04 está corrigido no escopo dos nove blocos apresentados no Mobile. O PR #51 passou no workflow pós-merge. Permanece uma ressalva de nomenclatura/proveniência: “fonte canônica verificada” pode sugerir autenticação integral que o cliente ainda não executa. Essa ressalva deve ser decidida sem reabrir o texto canônico.
