# P0-04 — Auditoria de autenticação, sessão e telemetria

**Status:** auditoria estática preliminar; não é certificação de segurança.  
**Base examinada:** `main` em `fdaece9969fa3e483f04aed3bf357e2f4d5cbf31` (merge do PR #25).  
**Escopo:** implementação Web e Mobile, cliente Supabase, layout raiz, configuração Expo, APIs do Research Lab e superfícies de telemetria localizadas no repositório.

## 1. Resultado executivo

A separação entre texto privado do Dia 001 e evidência enviada ao backend permanece preservada no código examinado. Esta auditoria, porém, identifica decisões de sessão e autenticação que impedem classificar o P0-04 como resolvido:

1. **Web:** sessão Supabase persistida em `window.localStorage`. O conteúdo é acessível a JavaScript executado na mesma origem; portanto, uma vulnerabilidade XSS pode expor tokens. Não é armazenamento HttpOnly.
2. **Web e Mobile:** o estado público dos contextos de autenticação inclui `accessToken`. O token é mantido em estado React e fica disponível a qualquer consumidor do contexto. Não foi demonstrada necessidade funcional para expor esse campo a toda a árvore.
3. **Web:** o provedor de runtime é montado no layout raiz e novamente na rota `/day-001`. Isso cria duas instâncias do cliente Supabase e duas árvores de estado de autenticação nessa rota. O impacto exato sobre refresh/listeners não foi medido, mas a duplicação é desnecessária e deve ser eliminada ou justificada.
4. **Mobile nativo:** a sessão usa Expo SecureStore com `WHEN_UNLOCKED_THIS_DEVICE_ONLY`; a implementação não usa AsyncStorage para persistir tokens. É uma fronteira melhor que localStorage, mas ainda requer teste em dispositivo e revisão do ciclo de vida/backup.
5. **Telemetria:** não foram localizadas integrações explícitas de analytics de terceiros nos arquivos e manifestos examinados, nem scripts de analytics no layout Web examinado. Isso **não prova ausência global**: a busca de código do GitHub não retornou resultados e o inventário não substitui inspeção do bundle/deploy, de scripts injetados pela hospedagem ou de configuração remota.

## 2. Evidências verificadas

### 2.1 Web — persistência da sessão

Arquivo: `apps/web/app/day-001/WebDay001Runtime.tsx`.

- Define a chave `hnk.web.auth.v1.*`.
- Implementa `getItem`, `setItem` e `removeItem` diretamente sobre `window.localStorage`.
- Cria o cliente Supabase com `persistSession: true` e `autoRefreshToken: true`.
- Mantém `accessToken` no estado React e o inclui no valor do contexto.
- A rota `apps/web/app/day-001/page.tsx` cria outro `WebDay001RuntimeProvider`.
- O layout `apps/web/app/layout.tsx` já monta `WebHnkRuntimeProvider`, que é um alias para o mesmo provedor.

**Classificação:** risco de exposição de sessão por XSS e duplicação de instâncias. Não há evidência nesta auditoria de que tokens sejam enviados a analytics; também não há teste de runtime que prove isso.

### 2.2 Mobile — persistência da sessão

Arquivos: `apps/mobile/src/features/auth/mobile-supabase.ts` e `AuthContext.tsx`.

- Em iOS/Android, o adaptador grava a sessão em Expo SecureStore.
- Usa o serviço `hnk.auth.v1` e a política `WHEN_UNLOCKED_THIS_DEVICE_ONLY`.
- Verifica disponibilidade, valida metadados e reconstrói valores em blocos.
- Em `Platform.OS === 'web'`, usa localStorage; portanto, o build Web do Expo não herda a proteção de SecureStore nativo.
- O contexto de autenticação também publica `accessToken`.
- O ciclo de refresh acompanha o estado do aplicativo nativo.

**Classificação:** desenho nativo promissor, pendente de testes de dispositivo, recuperação após falha parcial de gravação e revisão de backup/restauração.

### 2.3 Callbacks de autenticação

Arquivos: `packages/supabase-client/src/auth-callback.ts`, `WebDay001Runtime.tsx` e `AuthContext.tsx`.

- O parser aceita tanto `code` quanto `access_token`/`refresh_token` na URL.
- O fluxo de código usa `exchangeCodeForSession`; o fluxo de tokens usa `setSession`.
- A URL é limpa com `history.replaceState` após o processamento.

**Recomendação:** padronizar PKCE/code exchange como fluxo principal e manter o tratamento de token em fragmento apenas se houver necessidade documentada e teste de compatibilidade. Confirmar que callback, logs, erros e observabilidade nunca registram query/hash completos.

### 2.4 Research Lab

Arquivo: `apps/web/lib/research/auth.ts`.

- O acesso exige `HNK_RESEARCH_LAB_ENABLED === "true"` e um Bearer token configurado no servidor.
- A comparação é feita com `timingSafeEqual`.
- As respostas usam `Cache-Control: private, no-store`.
- O exemplo de ambiente marca o laboratório como desativado por padrão e descreve o token como server-only.

**Classificação:** controle explícito de acesso observado nas rotas verificadas. Ainda falta validar configuração real do deploy e cobertura de todas as rotas privadas.

### 2.5 Telemetria e analytics

Verificações feitas:

- `apps/web/app/layout.tsx`: não há script explícito de analytics no layout.
- `apps/web/package.json` e `apps/mobile/package.json`: não há dependência nominal de PostHog, Sentry ou Google Analytics nos manifestos examinados.
- `packages/lucidity-telemetry`: o módulo inspecionado modela transições de estado epistemológico; não é, por si, um SDK de analytics.
- Busca textual por integrações comuns e inspeção parcial da árvore do repositório não localizaram uma integração de analytics.

**Limite:** não foram inspecionados bundle de produção, Vercel/Expo/EAS, scripts de terceiros injetados fora do código, logs do provedor, nem tráfego de rede de uma sessão real. Portanto, o status correto é **“nenhuma integração explícita localizada no escopo estático examinado”**, não “telemetria inexistente”.

## 3. Ações recomendadas

### P0 — antes de declarar privacidade resolvida

1. **Consolidar o provedor Web:** manter uma única instância do provedor/cliente Supabase por árvore de aplicação e remover o aninhamento duplicado, após confirmar consumidores de contexto.
2. **Reduzir exposição do token:** retirar `accessToken` da interface pública do contexto se nenhum consumidor precisar dele. Quando necessário, fornecer uma operação estreita que não exponha o token a toda a árvore.
3. **Decidir formalmente a estratégia Web:** manter localStorage com aceitação explícita do risco XSS e CSP/hardening, ou migrar para sessão baseada em cookie HttpOnly via arquitetura server-side/BFF. Não fazer migração parcial que quebre refresh, RLS ou fluxos existentes.
4. **Testar logout e revogação:** garantir remoção da sessão persistida, limpeza do estado React, bloqueio de rotas e invalidação após expiração/revogação.
5. **Verificar telemetria em execução:** inspecionar deploy e tráfego real, inclusive scripts e headers injetados pelo host; documentar cada dado coletado, finalidade, retenção e opt-out.

### P1 — robustez

1. Testar SecureStore em iOS e Android, inclusive indisponibilidade, gravação interrompida, metadado inconsistente, reinstalação, backup e restauração.
2. Padronizar PKCE e testar callback com parâmetros malformados, erros e URLs contendo valores sensíveis.
3. Adicionar testes que garantam que credenciais, access tokens, refresh tokens, texto do Espelho, intenção e distrações não apareçam em logs, analytics ou payloads não autorizados.
4. Fazer revisão de todas as rotas do Research Lab e confirmar que segredo server-only não é prefixado com `NEXT_PUBLIC_`/`EXPO_PUBLIC_`.

## 4. Critérios de encerramento do P0-04

O P0-04 só poderá ser marcado como resolvido após:

- decisão arquitetural registrada para a sessão Web;
- provedor Web único e token fora do contexto amplo, ou justificativa documentada e aprovada;
- testes automatizados de sessão, logout, callback e ausência de vazamento em logs/payloads;
- verificação do deploy e tráfego de telemetria;
- testes nativos de SecureStore em dispositivos suportados;
- confirmação de que os textos privados continuam fora de persistência não cifrada e fora de telemetria.

## 5. O que não foi executado

Esta entrega é análise estática do código no GitHub. Não foram executados testes, typecheck, build, navegador, dispositivos, inspeção de tráfego, análise do bundle de produção ou verificação das configurações reais do Supabase/Vercel/Expo. Nenhuma alegação de aprovação de segurança ou de testes aprovados é feita.

## 6. Estado

**P0-04: PARCIAL — não encerrado.**  
A fronteira de texto privado do PR #25 permanece protegida no contrato de evidência estática; a autenticação Web, a exposição do token, a duplicação de provedores e a verificação operacional de telemetria ainda exigem trabalho.
