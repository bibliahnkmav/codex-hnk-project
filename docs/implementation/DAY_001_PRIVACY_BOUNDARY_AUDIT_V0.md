# Day 001 — Auditoria da fronteira de privacidade V0

**Status:** AUDITORIA ESTÁTICA DE CÓDIGO — NÃO É CERTIFICAÇÃO DE SEGURANÇA  
**Data:** 2026-12-18  
**Escopo:** rota web atual `/day-001`, fluxo Golden V2, adaptador Supabase e contratos de evidência.

## 1. Parecer executivo

A inspeção do código confirma que os textos livres de intenção, reflexão e distrações do Day 001 são mantidos em estado React no navegador e não são incluídos no payload de evidência enviado ao Supabase. O fluxo atual não grava esses textos em IndexedDB ou localStorage e não chama o Vault criptografado para persistir o Espelho da Alma.

Isso é coerente com um MVP sem diário persistente. Não comprova, por si só, segurança integral do navegador, proteção contra XSS, isolamento do dispositivo ou segurança da autenticação. O estado privado é efêmero: se a página for recarregada, fechada ou desmontada antes da conclusão, o conteúdo não tem garantia de recuperação.

**Conclusão:** a fronteira de conteúdo privado do MVP está implementada de forma restritiva no fluxo inspecionado, mas a pendência P0-04 deve permanecer **parcialmente atendida**, até a interface explicar explicitamente a perda do conteúdo efêmero e os testes/QA de segurança serem executados. Não se deve anunciar Vault persistente ou criptografia de diário no Day 001 web.

## 2. Evidências observadas

### 2.1 Estado dos campos livres na interface

Em `apps/web/app/day-001/Day001GoldenV2Web.tsx`:
- `intention`, `mirror` e `distractions` são mantidos por `useState`.
- Não foi encontrado uso de `localStorage`, `sessionStorage` ou IndexedDB para persistir esses campos nesse componente.
- Após o selo bem-sucedido, o componente limpa `intention`, `mirror` e `distractions`.
- A chamada de conclusão envia somente a contagem de distrações; não envia os textos digitados.
- O objeto `soulMirror` enviado à função de conclusão está vazio (`{}`); o builder tipado gera apenas `completed: true` e os campos estruturados opcionais, sem prosa livre.

### 2.2 Evidência persistida no servidor

Em `packages/supabase-client/src/day001-v2.ts`:
- `sealDay001V2` persiste duração, métricas seguras e o objeto de evidência estruturada em `practice_sessions`.
- A função não recebe campos para texto livre de intenção, Espelho ou distrações.
- O builder `buildDay001EvidenceV2` produz protocolo, SHA da fonte, identificador da sessão, durações, contagens, estados, avaliações estruturadas opcionais e referências opacas opcionais.

Em `packages/practice-contract/src/day001.ts`:
- A forma de evidência é tipada e não contém propriedades de prosa livre.
- Os campos de Vault e mídia são referências opacas; o builder não realiza criptografia nem persiste conteúdo.

Em `supabase/migrations/20260908011647_day001_completion_contract_v2.sql`:
- O validador SQL aceita uma lista restrita de propriedades e rejeita campos desconhecidos.
- Os blocos de Boaz, Meio e Espelho aceitam contagens, estados, classificações e referências opacas, não textos livres.

### 2.3 Autenticação e armazenamento local

Em `apps/web/app/day-001/WebDay001Runtime.tsx`:
- O adaptador de autenticação usa `window.localStorage` para persistência da sessão Supabase.
- Esse armazenamento é destinado ao estado de autenticação, não aos campos livres do Espelho ou das distrações.
- A presença de sessão de autenticação persistida não deve ser confundida com Vault privado criptografado.

### 2.4 Vault criptografado

Em `packages/supabase-client/src/vault.ts`:
- O adaptador de Vault aceita payload com ciphertext, nonce, AAD, algoritmo, versão criptográfica e checksum.
- A função de gravação exige payload cifrado previamente no cliente; a fronteira do adaptador não aceita propriedade de texto claro.
- A inspeção do fluxo Golden V2 não encontrou integração desse adaptador com os campos livres do Day 001.

A existência desse adaptador não prova que o Day 001 web tenha ciclo completo de chaves, recuperação, rotação, exclusão verificável ou UX de perda de chave. Esses controles não foram validados nesta auditoria.

## 3. O que o servidor recebe no fluxo atual

O fluxo de conclusão pode transmitir/persistir:
- identificador da sessão e identificadores de protocolo;
- SHA da fonte canônica;
- duração total e durações das práticas;
- contagem de distrações (não os nomes/textos);
- contagem de retornos de atenção;
- flags de prática e confirmação;
- metadados de conclusão e progressão associados à conta autenticada.

O fluxo inspecionado não envia:
- texto da intenção/âncora;
- texto do Espelho da Alma;
- conteúdo textual das três distrações;
- gravação ou transcrição vocal.

Portanto, a mensagem correta é **“os textos livres permanecem somente na memória desta página e não são enviados ao servidor”**, e não “nenhum dado é enviado”.

## 4. Riscos e lacunas remanescentes

1. **Perda não suficientemente explícita:** a interface informa que os textos permanecem locais e são apagados após o selo, mas deve explicar, antes da digitação, que recarregar/fechar a página pode apagá-los sem recuperação.
2. **Sem persistência privada:** não há salvamento local durável dos textos. Isso é uma limitação intencional do MVP, não uma falha a corrigir com armazenamento em claro.
3. **Sem Vault integrado:** não alegar diário criptografado/persistente no Day 001.
4. **Autenticação:** tokens/sessão são persistidos em localStorage pelo adaptador de auth. Isso merece avaliação de segurança web própria; não equivale a persistência do diário.
5. **Segurança operacional não certificada:** não foram executados testes de segurança, análise de dependências, revisão de XSS, testes de isolamento por usuário, nem QA no navegador real.
6. **Telemetria:** a inspeção estática deste componente não demonstra a configuração global de analytics/telemetria de toda a aplicação. A exclusão global precisa de verificação separada.

## 5. Melhorias recomendadas

### P0-04-A — Aviso de conteúdo efêmero
Adicionar aviso visível antes dos campos livres: o conteúdo fica apenas na memória desta página; fechar, recarregar ou perder a página pode apagá-lo; não há recuperação nem sincronização.

### P0-04-B — Preservar o modo sem diário
Manter o Day 001 sem persistência de texto privado enquanto o ciclo de chaves, recuperação, perda, exclusão e segurança não estiver aprovado e testado. Não introduzir localStorage/IndexedDB em claro como atalho.

### P0-04-C — Testes de fronteira
Criar testes que confirmem que intenção, Espelho e textos das distrações nunca aparecem em `metrics`, `evidence`, RPC, logs ou telemetria; confirmar que somente a contagem de distrações é transmitida.

### P0-04-D — Revisão de autenticação e segurança web
Auditar persistência de tokens, políticas CSP/XSS, dependências e configuração de telemetria antes da liberação pública.

## 6. Critério de encerramento

P0-04 poderá ser encerrado para o MVP sem diário persistente quando:
- o aviso de efemeridade estiver implementado e validado na interface;
- testes automatizados provarem que os textos livres não atravessam a fronteira de rede;
- a configuração de telemetria estiver verificada;
- QA de segurança web e autenticação estiver documentado;
- a documentação não prometer Vault ou recuperação que não estejam implementados.

A liberação de um Vault persistente é um escopo futuro separado e depende de aprovação própria do ciclo de chaves e recuperação.

## 7. Fontes inspecionadas

- `apps/web/app/day-001/Day001GoldenV2Web.tsx`
- `apps/web/app/day-001/WebDay001Runtime.tsx`
- `packages/supabase-client/src/day001-v2.ts`
- `packages/practice-contract/src/day001.ts`
- `packages/supabase-client/src/vault.ts`
- `supabase/migrations/20260908011647_day001_completion_contract_v2.sql`
- `docs/architecture/HNK_PRACTICE_SESSION_EVIDENCE_PERSISTENCE_V1.md`

**Limite da auditoria:** inspeção estática do código e dos documentos no branch `main`. Nenhum teste, build, typecheck, execução de banco ou QA de navegador foi realizado nesta etapa.
