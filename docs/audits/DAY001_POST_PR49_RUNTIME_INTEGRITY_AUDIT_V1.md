# Day 001 — Auditoria pós-PR #49: integridade da fonte e limites da validação funcional

**Status:** AUDITORIA ESTÁTICA — DOCUMENTAÇÃO  
**Data:** 2026-12-20  
**Base:** `main`, após o merge do PR #49 no commit `6c68012947cff3fe9e84d09d413b97e1b97000da`  
**Escopo:** inspeção do loader Mobile, componentes Web/Mobile, testes versionados, workflow de validação e fonte canônica.  
**Fora do escopo:** alterações de código, cânone, ADR, SQL, schema, RLS, triggers, banco remoto, execução local de testes, E2E em navegador/dispositivo, tráfego de rede e inspeção de Supabase live.

## 1. Resultado executivo

O PR #49 está integrado em `main`. O workflow pós-merge `Day 001 Golden validation`, run `50671631551`, concluiu com sucesso. O workflow executou a verificação da fonte Markdown canônica, a Golden validation suite e os testes Mobile de privacidade/paridade.

A revisão estática confirma que o Mobile passou a apresentar os nove blocos canônicos previstos, preserva o aviso de reconciliação editorial do Pilar do Meio e distingue a sessão autenticada da origem/verificação da fonte. O texto da âncora também foi harmonizado. O arquivo canônico permaneceu inalterado, com blob SHA `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366`.

**Novo achado relevante:** o loader Mobile confere o valor declarado em `source_sha`, mas não recalcula o hash do `raw_markdown` recebido. Portanto, a verificação de fonte no cliente não demonstra que o conteúdo efetivamente exibido corresponde ao SHA declarado.

Nenhum achado desta auditoria prova adulteração, falha de RLS, vazamento de dados ou comprometimento do banco remoto. A conclusão é limitada à implementação estática e aos testes versionados.

## 2. Evidências inspecionadas

| Artefato | SHA do blob / referência |
|---|---|
| Merge PR #49 | `6c68012947cff3fe9e84d09d413b97e1b97000da` |
| `canon/capitulo-01-kether/dia-001.md` | `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366` |
| `apps/mobile/src/features/kether/day001-data.ts` | `693adf1ef9c3341d7c370caddfd793e506ca4454` |
| `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx` | `c6293fc09ca314331e422624f37476121c33b872` |
| `apps/mobile/src/features/kether/day001-data.test.mjs` | `2d996c383b000c55c34d928ea55c905a731b2e92` |
| `apps/mobile/src/features/kether/Day001GoldenV2Mobile.test.mjs` | `44a84fc4220e6b25e823f13c35cf9bf92363275b` |
| `apps/web/app/day-001/Day001GoldenV2Web.tsx` | `a8891cedef21f4c1d9176a690bb60e97e41e9739` |
| `.github/workflows/day001-golden-validation.yml` | `9297cf8ba4cdcbe587cac15eca2b8d89d7e086fe` |
| Pós-merge CI | run `50671631551` — SUCCESS |

Os SHAs de arquivos são identificadores Git blob; não devem ser interpretados como SHA-256 do conteúdo.

## 3. Achados

### F-04 — Loader Mobile confia no SHA declarado e não verifica o conteúdo recebido

**Severidade:** MÉDIA — integridade da fonte exibida  
**Estado:** ABERTO — requer correção técnica em PR separado.

Em `day001-data.ts`, `fromSupabaseRow()` rejeita linhas cujo `status` não seja `canon`, cujo `source_sha` não corresponda ao valor esperado ou cujos metadados/blocos obrigatórios estejam ausentes. Em seguida, extrai os nove blocos de `content.raw_markdown` e os utiliza no snapshot apresentado ao usuário.

O loader não recalcula o hash do `raw_markdown` recebido nem compara o conteúdo extraído, bloco a bloco, com um manifesto local confiável. O campo `source_sha` é uma declaração presente na própria linha consultada.

O teste `day001-data.test.mjs` evidencia o limite: constrói um `raw_markdown` sintético com textos como “Conteúdo válido de ...”, define `source_sha` como o SHA canônico esperado e espera que o loader aceite a linha como `source: 'supabase'`. Esse teste verifica a aceitação dos metadados declarados, não a correspondência criptográfica entre o conteúdo e o SHA.

**Impacto:** a etiqueta `FONTE CANÔNICA VERIFICADA` pode ser exibida para conteúdo cujo campo de SHA declarado coincide com o esperado, mesmo que o texto recebido não seja o conteúdo canônico. Isso não demonstra que um usuário não autorizado consiga alterar a linha; permissões, RLS e integridade do banco não foram testadas aqui. O achado é que o próprio cliente não prova a integridade do payload que apresenta.

**Recomendação técnica:** escolher uma das estratégias abaixo e documentá-la:
1. Comparar os nove blocos recebidos com um manifesto local confiável contendo hashes por bloco; ou
2. Recalcular no cliente um digest definido sobre bytes normalizados do conteúdo completo e compará-lo com um digest esperado, cuja origem não seja a mesma linha não verificada; ou
3. Se a intenção for que o conteúdo canônico venha exclusivamente do bundle versionado, apresentar o conteúdo local e usar o servidor apenas para confirmar elegibilidade/estado, sem tratar o texto remoto como fonte verificada.

A solução deve definir claramente normalização de quebras de linha, UTF-8, limites de conteúdo e versão do algoritmo. Não basta comparar um campo de hash fornecido junto com o próprio conteúdo. Não alterar o arquivo canônico para resolver este achado.

### F-05 — CI verde não constitui validação funcional E2E

**Severidade:** BAIXA — cobertura/garantia de qualidade  
**Estado:** ABERTO — etapa de validação operacional futura.

O workflow pós-merge executa verificadores Node e testes `node --test` para o loader e o componente Mobile. O teste `Day001GoldenV2Mobile.test.mjs` lê os arquivos TSX como texto e verifica padrões/expressões; o teste do loader usa um cliente Supabase simulado. Isso é útil para contratos estáticos, mas não monta nem executa o aplicativo React Native, não valida renderização real, acessibilidade, áudio, ciclo de vida, conectividade, RPC, RLS ou telemetria.

A verificação Web/Mobile de requisitos de conclusão também compara expressões `canSeal` extraídas do código. Ela não demonstra que as interações reais produzem o mesmo resultado em navegadores e dispositivos.

**Recomendação:** manter o resultado do CI descrito como validação automatizada estática/contratual. Planejar uma matriz E2E separada para navegador e dispositivos suportados, incluindo sessão autenticada, fallback offline, divergência de fonte, bloqueio do selo, retorno seguro, áudio, fechamento/recarregamento e comportamento da reflexão temporária. Inspecionar tráfego/telemetria apenas em ambiente de teste autorizado.

## 4. Verificações dos pontos aprovados no PR #49

- **Paridade de apresentação:** os nove campos são renderizados no Mobile: Doutrina, Kavanah e Ordália de Jachin, Boaz e Pilar do Meio.
- **Reconciliação editorial:** o Mobile mantém o rótulo de Ordália do Pilar do Meio como reconciliação editorial.
- **Indicador de fonte:** o helper separa sessão não autenticada, pacote offline em sessão autenticada, fonte canônica verificada e fonte não verificada.
- **Âncora:** o texto agora declara que a escolha permanece local e não altera XP, Grade, protocolo, atributo ou acesso.
- **Cânone:** o blob de `canon/capitulo-01-kether/dia-001.md` permanece com SHA `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366`.

## 5. Fronteira de privacidade

A inspeção estática continua compatível com a decisão vigente:
- `intention` e `mirror` são estados locais da tela;
- o Mobile informa que os textos não são cifrados, salvos ou enviados ao servidor e podem ser perdidos ao fechar/recarregar;
- o payload de conclusão envia `soulMirror: {}`;
- a contagem das distrações é enviada, não os textos;
- o fluxo Day 001 não chama persistência do Vault.

**Limite:** não houve inspeção de tráfego de rede, logs, telemetria em runtime, armazenamento real do dispositivo ou banco Supabase live. Portanto, esta auditoria não certifica operacionalmente a privacidade.

## 6. Plano de tratamento

1. Tratar F-04 antes de considerar a verificação de fonte Mobile criptograficamente suficiente.
2. Preparar correção em PR independente, sem editar o cânone, sem modificar Web por conveniência e sem alterar ADR-002, SQL, schema, RLS, triggers ou Vault.
3. Acrescentar teste negativo que forneça texto alterado com `source_sha` declarado correto e confirme que o loader rejeita o payload.
4. Acrescentar testes positivos para o conteúdo canônico real, incluindo normalização de bytes e todos os nove blocos.
5. Planejar E2E e validação operacional em etapa própria; não declarar esses controles concluídos antes da execução.

## 7. Limites e autorização

Esta entrega é documentação de auditoria. Não altera código, cânone, conteúdo editorial, ADR, SQL, schema, RLS, triggers, banco remoto ou Vault. Não executa testes novos nem acessa Supabase live.

**Nenhuma implementação é autorizada por este documento.** Qualquer correção deve ser apresentada em PR separado. O merge continua sujeito à autorização específica do usuário.

## 8. Progresso

- [x] Confirmar merge do PR #49 e CI pós-merge.
- [x] Conferir a preservação do SHA canônico.
- [x] Revisar os nove blocos, indicador de fonte e texto da âncora.
- [x] Inspecionar loader, testes e workflow.
- [x] Registrar a lacuna de integridade do conteúdo recebido.
- [x] Distinguir CI estático de validação E2E.
- [ ] Revisão humana do achado F-04.
- [ ] Correção de integridade em PR separado, após aprovação.
- [ ] E2E em navegador/dispositivos e verificação operacional autorizada.

**Conclusão:** o PR #49 cumpriu os três pontos aprovados e o CI pós-merge passou. A verificação de fonte Mobile, contudo, ainda confia no SHA declarado pela linha e não prova que o conteúdo remoto corresponde a esse SHA. A próxima correção deve ser limitada a esse contrato de integridade, mantendo o cânone intacto.
