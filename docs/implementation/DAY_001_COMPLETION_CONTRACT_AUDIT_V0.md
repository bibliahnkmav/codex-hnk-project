# Day 001 — Auditoria do contrato de conclusão V0

**Status:** AUDITORIA ESTÁTICA — NÃO É VALIDAÇÃO DE EXECUÇÃO  
**Data:** 2026-12-18  
**Escopo:** Golden V2 Web, adapter `@hnk/supabase-client`, `@hnk/practice-contract`, contrato SQL V2 e testes/validadores existentes.

## 1. Parecer executivo

O repositório já contém uma cadeia técnica coerente para a conclusão do Day 001: verificação de identidade canônica no cliente, abertura de sessão autenticada, construção de Evidence V2 tipada, persistência de evidência estruturada, RPC de conclusão e resposta autoritativa do servidor. O contrato SQL vincula a sessão ao usuário autenticado, confere o identificador do contrato e o SHA canônico, valida os campos permitidos e trata a conclusão/XP com idempotência.

Entretanto, a inspeção estática não prova que a cadeia funciona em ambiente real. Não foram executados testes, build, typecheck, SQL smoke test ou QA de navegador. Também permanecem questões de instrumentação e de confiabilidade da evidência produzida pelo cliente.

**Conclusão:** P0-05 está **implementado em sua arquitetura principal, mas ainda não validado de ponta a ponta**. Não deve ser marcado como concluído até execução de testes e confirmação do comportamento em ambiente de QA.

## 2. Caminho observado

1. `Day001GoldenV2Web` consulta `codex_days` e exige `status = canon` e correspondência exata de `source_sha` com `DAY001_CANON_SOURCE_SHA`.
2. Ao entrar em Jachin, `ensureSession()` tenta criar uma sessão V2, desde que o usuário esteja autenticado e o cânone tenha sido verificado.
3. O botão de selo depende de sessão, cânone verificado, operador 528 iniciado, três retornos confirmados, duração positiva nas três práticas, três distrações preenchidas e confirmação voluntária.
4. `sealDay001V2` constrói Evidence V2 e métricas seguras, atualiza `practice_sessions` para `evidence_pending` e chama `complete_codex_day_v2`.
5. O SQL verifica usuário, sessão, estado, contrato ativo, identidade da Quest, SHA da fonte e evidência. A primeira conclusão gera evento de XP e resposta autoritativa; o identificador de conclusão protege contra repetição.
6. A interface de selo apresenta XP, estado e eventos retornados pelo servidor, distinguindo primeira conclusão de repetição idempotente.

## 3. Controles encontrados

### 3.1 Identidade canônica
- O cliente compara o SHA consultado no dataset com `DAY001_CANON_SOURCE_SHA`.
- O contrato de conclusão registra `HNK-KETHER-D001-COMP-V2`, `HNK-KETHER-D001-V2` e o SHA correspondente.
- A RPC verifica novamente contrato, dia, identidade da Quest e SHA antes de concluir.

### 3.2 Evidência estruturada
- `buildDay001EvidenceV2` produz protocolo e SHA fixos, sessão, estados, durações, contagens, retornos, confirmação voluntária e referências opacas opcionais.
- O validador SQL rejeita propriedades desconhecidas e valida os tipos e valores esperados.
- O conteúdo livre de intenção, Espelho e distrações não integra o schema de Evidence V2.

### 3.3 Idempotência e XP
- O cliente cria um `clientCompletionId` derivado da sessão.
- A RPC serializa a solicitação por usuário e identificador de conclusão.
- A tabela de recibos guarda a resposta; a repetição com o mesmo identificador retorna a mesma resposta.
- O smoke test SQL documenta a expectativa de um único evento de 150 XP e replay estável.

### 3.4 Estado e apresentação
- O cliente não concede XP localmente como autoridade.
- A tela final consome `xp_awarded`, `first_completion`, `completion_contract_id`, `server_completed_at` e eventos da resposta do servidor.

## 4. Lacunas e riscos identificados

1. **Execução não comprovada:** os arquivos de teste e o script `validate:day001` existem, mas não há evidência de execução bem-sucedida nesta auditoria.
2. **Evidência originada no cliente:** a UI confirma estados localmente e o builder os serializa. O servidor valida a estrutura e a sessão, mas não observa diretamente se cada exercício foi realmente executado. A evidência deve ser descrita como registro estruturado submetido pelo cliente e validado pelo contrato, não como prova independente da experiência subjetiva.
3. **Tempo mínimo:** a interface exige duração maior que zero, e o contrato aceita inteiros não negativos. Não foi encontrada exigência de completar exatamente 10, 5 e 3 minutos. Isso pode ser intencional; a política de duração precisa ser explicitada no contrato de produto.
4. **Operador 528:** a UI exige que o operador tenha sido iniciado, mas a evidência enviada informa `stoppedForDiscomfort: false` e não transmite duração efetiva do operador no fluxo atual. A semântica do requisito “iniciado” precisa ser validada e documentada.
5. **Atualização pré-RPC:** `sealDay001V2` atualiza `practice_sessions` pelo ID antes da RPC. A proteção de propriedade depende também das políticas RLS da tabela; essa auditoria não certificou a configuração RLS efetivamente implantada.
6. **Interrupção e retomada:** o código possui controles de pausa/encerramento e timers locais, mas não foi validado se uma sessão interrompida pode ser retomada, abandonada ou retomada após recarregar sem criar estados inconsistentes.
7. **Caminhos legados:** o repositório contém adapters e componentes anteriores. É necessário confirmar que nenhum caminho legado pode conceder conclusão/XP ou contornar o contrato V2.
8. **Estado de deployment:** o código e a migração no repositório não comprovam que a versão correspondente está implantada no Supabase usado pela aplicação.

## 5. Testes e validadores encontrados

- `scripts/validate-day001-golden.mjs` agrega validadores de contrato, renderer, resolver canônico, practice contract, completion service, backend V2, visual contract, assets, editorial, quest pack e integração runtime.
- `supabase/tests/day001_completion_v2_smoke.sql` descreve um smoke test transacional para primeira conclusão, replay idempotente, 150 XP e exclusão de plaintext.
- Existem testes de apresentação do Day 001, incluindo selo final e fronteira de Vault/Espelho.
- O pacote `@hnk/practice-contract` possui typecheck/build configurados.
- Não foi identificado, nesta inspeção, um teste unitário dedicado para `packages/supabase-client/src/day001-v2.ts`.

A presença desses arquivos é evidência de cobertura planejada, não de execução ou aprovação.

## 6. Próximas ações técnicas

### P0-05-A — Executar a suíte Golden
Executar `pnpm validate:day001`, registrar o resultado completo e corrigir falhas sem modificar o texto canônico.

### P0-05-B — Executar typecheck e build
Executar `pnpm --filter @hnk/web typecheck`, testes web e build, além do typecheck/build dos pacotes envolvidos.

### P0-05-C — Executar smoke test no banco de QA
Executar `supabase/tests/day001_completion_v2_smoke.sql` em ambiente de QA, confirmar a migração aplicada, RLS, primeira conclusão e replay idempotente.

### P0-05-D — Cobrir interrupção e retomada
Adicionar cenários para sessão criada e abandonada, prática pausada, falha de rede após persistir Evidence, repetição da RPC, troca de conta e tentativa de usar sessão alheia.

### P0-05-E — Verificar exclusão dos caminhos de bypass
Auditar todos os caminhos de conclusão Day 001 e confirmar que apenas o contrato V2 autoritativo pode registrar a primeira conclusão e conceder XP.

### P0-05-F — Confirmar deployment
Registrar a versão implantada da aplicação, migração e contrato ativo no ambiente que será usado na avaliação prática real.

## 7. Critério de encerramento

P0-05 só poderá ser encerrado quando:
- a suíte Golden, typecheck, build e testes relevantes passarem;
- o smoke test SQL passar em ambiente de QA;
- RLS e propriedade de sessão forem verificadas;
- interrupção, repetição e falhas de rede tiverem comportamento documentado e testado;
- não existir caminho legado capaz de conceder XP ou selo fora do contrato V2;
- o código e as migrações correspondentes estiverem implantados no ambiente de avaliação.

**Limite desta auditoria:** leitura estática dos arquivos do branch `main`. Nenhum comando de teste foi executado, nenhum banco foi acessado e nenhum deployment foi verificado.
