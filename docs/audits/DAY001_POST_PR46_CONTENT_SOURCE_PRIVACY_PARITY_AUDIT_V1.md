# Day 001 — Auditoria pós-PR #46: paridade de conteúdo, fonte e privacidade

**Status:** AUDITORIA ESTÁTICA — DOCUMENTAÇÃO  
**Data:** 2026-12-20  
**Base inspecionada:** `main`, snapshot cujo commit mais recente identificado nesta consulta foi `e838be2f8a9c77ef3eb721ebd038c1581ba1e862`  
**Escopo:** comparação dos componentes Day 001 Web/Mobile, carregamento e verificação da fonte canônica, fronteira de reflexão privada e testes existentes.  
**Fora do escopo:** alterações de código, SQL, schema, RLS, triggers, banco remoto, ADR, cânone editorial, testes E2E em dispositivo/navegador e inspeção de Supabase live.

## 1. Resultado executivo

A correção de status canônico introduzida pelo PR #46 está presente na versão atual consultada: o loader Mobile seleciona `status`, rejeita linhas cujo status não seja `canon` e exige SHA e conteúdo canônico válidos. O CI pós-merge registrado para o commit do PR #46 concluiu com sucesso (workflow run `50663109932`).

A fronteira de privacidade também permanece coerente com a ADR-002 e com o PR #44: reflexão e intenção são mantidas em memória na tela, não são cifradas nem persistidas no Vault pelo fluxo Day 001; o payload de conclusão envia `soulMirror: {}`, e o conteúdo textual das distrações não é enviado, apenas sua contagem.

Foram identificadas diferenças de apresentação entre Web e Mobile e uma possível imprecisão no indicador de fonte do Mobile. Nenhum achado demonstra perda do texto canônico no repositório, vazamento de reflexão privada, bypass de autenticação ou falha no banco remoto.

## 2. Evidências inspecionadas

| Artefato | SHA do blob / referência |
|---|---|
| `apps/web/app/day-001/Day001GoldenV2Web.tsx` | `a8891cedef21f4c1d9176a690bb60e97e41e9739` |
| `apps/mobile/src/features/kether/Day001GoldenV2Mobile.tsx` | `46c0cb89741ccf6ec8fc0d7c24679c3572150bb9` |
| `apps/mobile/src/features/kether/day001-data.ts` | `1184c9ae50cc893dfa1e62331253cfdfdb4df8ce` |
| `apps/mobile/src/features/kether/Day001GoldenV2Mobile.test.mjs` | `6c4380be5bd01b48376562edac3b1ad826792b5a` |
| `apps/mobile/src/features/kether/day001-data.test.mjs` | `135a96c50729faa35f5f89b1e2b74694a161be01` |
| `docs/architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md` | `92682357e610272d44e648f75ba853c5b352bf1d` |
| PR #46 | `4d882935226cfed8b3ef71d068d60342b5166e4f` |
| CI pós-merge PR #46 | run `50663109932` — SUCCESS |

Os hashes acima identificam os blobs consultados; não são hashes SHA-256 do conteúdo.

## 3. Achados

### F-01 — Mobile não apresenta todos os blocos canônicos exibidos no Web

**Severidade:** MÉDIA — paridade de conteúdo / experiência  
**Estado:** ABERTO — requer decisão de produto/editorial antes de implementação.

Na interface Web, o fluxo apresenta:
- Jachin: Doutrina, Kavanah e Ordália;
- Boaz: Doutrina, Kavanah e Ordália;
- Pilar do Meio: Doutrina, Kavanah e bloco de Ordália em reconciliação editorial, além de Kavanah.

Na interface Mobile inspecionada:
- Jachin: Doutrina e Kavanah; não há apresentação do bloco de Ordália;
- Boaz: Doutrina; não há apresentação de Kavanah nem de Ordália;
- Pilar do Meio: Doutrina; não há apresentação de Kavanah nem do bloco de Ordália/reconciliação.

O loader Mobile extrai atualmente Jachin Doutrina/Kavanah, Boaz Doutrina/Kavanah/Ordália e Pilar do Meio Doutrina/Kavanah. Não extrai Jachin Ordália nem o bloco de Ordália do Pilar do Meio. A interface Mobile também não consome todos os campos que já carrega.

**Impacto:** as plataformas não oferecem a mesma sequência de conteúdo canônico. O achado não indica que os trechos tenham sido removidos do arquivo canônico; aponta que não estão todos apresentados no Mobile.

**Recomendação:** antes de alterar a interface, confirmar se a experiência Mobile deve reproduzir integralmente a sequência Web ou se há uma decisão de produto aprovada para uma apresentação reduzida. Se a paridade integral for a decisão, ampliar o snapshot/loader para os blocos ausentes e apresentá-los sem reescrever ou simplificar o texto-fonte. Preservar o aviso de reconciliação editorial do Pilar do Meio. Não editar o cânone para resolver uma diferença de interface.

### F-02 — Indicador Mobile “CANON LIVE” não representa diretamente a verificação canônica

**Severidade:** BAIXA — clareza de estado / comunicação  
**Estado:** ABERTO.

No Mobile, o valor `live` é derivado de configuração, autenticação e disponibilidade do cliente. O cabeçalho apresenta “CANON LIVE” quando `live` é verdadeiro. Separadamente, `canonicalVerified` exige que o snapshot tenha origem Supabase e SHA canônico esperado.

O loader retorna o pacote offline quando não há cliente, quando a consulta falha, quando não há linha ou quando a linha/conteúdo não passa pela validação. Portanto, é possível que a sessão esteja autenticada (`live === true`) enquanto o snapshot exibido veio do pacote offline (`day.source === 'offline-bundle'`). Nesse cenário, o botão de prática canônica continua bloqueado por `canonicalVerified`, mas o cabeçalho pode continuar mostrando “CANON LIVE”.

**Impacto:** o controle de acesso à prática permanece separado e bloqueado pela verificação canônica; o problema identificado é a mensagem de estado, que pode sugerir que o cânone remoto foi confirmado quando isso não ocorreu.

**Recomendação:** separar visualmente “sessão autenticada” de “fonte canônica verificada”. O rótulo de fonte deve derivar de `day.source` e `canonicalVerified`, não apenas de `live`. Adicionar teste cobrindo sessão autenticada com fallback offline.

### F-03 — Texto da âncora apresenta promessa de uso futuro apenas no Mobile

**Severidade:** BAIXA — consistência de comunicação  
**Estado:** ABERTO / avaliar.

No Web, a escolha da âncora é descrita como uma posição de partida que não define a experiência nem altera o cânone. No Mobile, a mensagem afirma que a escolha “serve apenas para mediação futura”. A segunda redação pode criar expectativa de que a informação será utilizada futuramente, embora o fluxo Day 001 observado mantenha o estado em memória e não apresente persistência.

**Recomendação:** harmonizar a redação entre plataformas. Não prometer mediação futura ou uso posterior sem uma funcionalidade e uma política de dados aprovadas.

## 4. Fronteira de privacidade — resultado da inspeção estática

**Compatível com a decisão vigente no fluxo Day 001, conforme arquivos consultados:**
- `intention` e `mirror` são estados locais da tela;
- Mobile informa explicitamente que os textos não são cifrados, salvos ou enviados ao servidor e que podem ser perdidos ao fechar/recarregar;
- Web informa que os textos permanecem na memória da página e podem ser perdidos ao fechar/recarregar;
- a chamada de conclusão usa `soulMirror: {}`;
- Mobile e Web enviam apenas a contagem das distrações, não os textos digitados;
- o fluxo Mobile não contém as chamadas de persistência remota do Vault removidas no PR #44;
- a ADR-002 mantém a exigência de não persistir reflexão privada até que identidade local, ciclo de chaves e recuperação estejam definidos e testados.

**Limite da conclusão:** isso é uma leitura estática do código e dos contratos versionados. Não foi realizada inspeção de tráfego de rede, telemetria em execução, logs remotos, banco Supabase live, dispositivos ou navegadores. Portanto, não constitui certificação operacional completa de privacidade.

## 5. Verificação canônica e testes

O loader Mobile:
- seleciona `status` junto aos demais campos de `codex_days`;
- rejeita `status !== 'canon'`;
- exige o SHA canônico esperado, metadados do Day 001 e blocos de conteúdo obrigatórios;
- retorna o pacote offline quando a validação falha.

Os testes versionados cobrem:
- aceitação de linha canônica com SHA e status corretos;
- rejeição de status draft mesmo com SHA correspondente;
- rejeição de SHA incorreto;
- rejeição de conteúdo ausente/malformado;
- ausência de persistência de reflexão no Vault;
- reflexão opcional/efêmera;
- presença dos requisitos centrais de `canSeal` nas duas plataformas.

Os testes de paridade e privacidade do componente são predominantemente verificações estáticas de texto/expressões. Não demonstram execução de interface, ciclo de vida do app, reprodução de áudio, comportamento em segundo plano, tráfego Supabase, RLS/RPC, nem igualdade visual/conteudística de todas as seções. O CI pós-merge do PR #46 passou, mas esse resultado não substitui esses testes adicionais.

## 6. Plano recomendado

1. Obter decisão explícita sobre paridade integral do conteúdo canônico Web/Mobile.
2. Se aprovada, implementar somente a apresentação dos blocos faltantes no Mobile, preservando o texto canônico e o aviso editorial existente.
3. Corrigir o indicador Mobile para distinguir autenticação, origem offline e fonte canônica verificada.
4. Harmonizar o texto da âncora, sem criar promessa de persistência ou mediação futura.
5. Acrescentar testes de contrato para os blocos canônicos apresentados em cada plataforma e para o estado autenticado com fallback offline.
6. Planejar posteriormente testes E2E em navegador/dispositivo e validação de rede/telemetria. Não declarar esses controles certificados antes de executá-los.

## 7. Limites e autorização

Esta entrega é documentação de auditoria. Não altera código, cânone, conteúdo editorial, ADR-002, SQL, schema, RLS, triggers, banco remoto ou Vault. Não executa testes novos nem acessa Supabase live.

**Nenhuma implementação é autorizada por este documento.** A decisão de produto/editorial sobre a paridade de conteúdo deve preceder a correção F-01. Qualquer mudança de código deve ser proposta em PR separado, com testes e CI; merge permanece sujeito à autorização específica do usuário.

## 8. Progresso desta etapa

- [x] Confirmar estado do PR #46 e CI pós-merge registrado.
- [x] Inspecionar Web, Mobile, loader, testes e ADR-002.
- [x] Registrar diferenças de apresentação e estado da fonte.
- [x] Verificar estaticamente a fronteira de reflexão privada.
- [ ] Revisão humana dos achados e decisão sobre paridade de conteúdo.
- [ ] Eventual implementação em PR separado, somente após decisão aprovada.
- [ ] Testes E2E e verificações operacionais, em etapa própria.

**Conclusão:** a correção F-01/F-02 da auditoria anterior está presente. A próxima decisão necessária não é uma alteração do cânone: é definir se a experiência Mobile deve apresentar todos os blocos canônicos já exibidos no Web.