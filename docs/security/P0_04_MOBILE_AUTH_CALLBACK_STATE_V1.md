# P0-04 — Estado atual do callback de autenticação Mobile

**Tipo:** adendo de auditoria documental  
**Base:** `main` em `3f6fe73d90647bf8160835d4d0de66436af5e44f`  
**Status:** constatação estática; não é certificação de segurança nem validação em dispositivo.

## 1. Constatação

A política de callback de autenticação é deliberadamente diferente entre Web e Mobile:

- **Web:** `parseWebAuthCallbackUrl` rejeita respostas que contenham `access_token` ou `refresh_token` na query ou no fragmento. O fluxo aceito para autenticação bem-sucedida é o código de autorização, trocado por `exchangeCodeForSession(code)`.
- **Mobile:** `AuthContext.tsx` usa `parseAuthCallbackUrl`. Quando o parser retorna `kind: 'tokens'`, o aplicativo chama `client.auth.setSession({ access_token, refresh_token })`. Quando retorna `kind: 'code'`, usa `exchangeCodeForSession(code)`.
- **Contrato compartilhado:** `auth-callback.ts` mantém o parser genérico compatível com tokens e expõe um parser Web mais restritivo. O comentário do código declara que o contrato legado de tokens permanece disponível somente para consumidores nativos até que o ciclo PKCE nativo seja validado separadamente.
- **Persistência nativa:** `mobile-supabase.ts` usa Expo SecureStore em plataformas nativas, com `WHEN_UNLOCKED_THIS_DEVICE_ONLY`; no Expo Web, usa localStorage.

## 2. Testes existentes no repositório

`packages/supabase-client/src/auth-callback.test.ts` cobre:
1. leitura de tokens de um deep link HNK para o contrato nativo;
2. leitura de callback PKCE;
3. rejeição de tokens pelo parser Web, tanto em query quanto em fragmento;
4. tratamento de erros de callback;
5. rejeição de sessão incompleta.

A existência desses testes não prova que foram executados nesta revisão, nem valida o recebimento real de links em iOS/Android. Não há, neste adendo, alegação de execução de testes, typecheck, build ou QA em dispositivo.

## 3. Risco e decisão

**Não remover o suporte nativo legado neste momento.** A remoção pode quebrar links de confirmação/recuperação já emitidos ou fluxos de autenticação ainda dependentes do formato de tokens.

A migração nativa para PKCE deve ser tratada como mudança própria, com:
- confirmação dos tipos de link emitidos pelo Supabase para confirmação de e-mail, recuperação de senha e outros fluxos habilitados;
- validação de redirect/deep link em iOS e Android instalados;
- testes de cold start e aplicativo já aberto;
- tratamento de código expirado, reutilizado, inválido e erro retornado pelo provedor;
- confirmação de que tokens não aparecem em logs, mensagens, telemetria ou URLs persistidas;
- plano de compatibilidade/expiração para links legados antes de retirar `setSession` do callback;
- teste automatizado do contrato final e QA em dispositivos suportados.

## 4. Estado atualizado do P0-04

| Área | Estado observado |
|---|---|
| Callback Web | PKCE/code exchange; tokens em URL rejeitados pelo parser Web. |
| Callback Mobile | PKCE aceito, mas formato legado de tokens ainda aceito. |
| Sessão Mobile nativa | Expo SecureStore; requer QA em dispositivos e cenários de falha. |
| Sessão Expo Web | localStorage; permanece sujeito à exposição por JavaScript/XSS. |
| Headers Web | quatro headers configurados e contrato de configuração executado em CI; entrega HTTP em produção ainda não verificada. |
| Telemetria de produção | não verificada por inspeção de deploy/tráfego. |

**Conclusão:** P0-04 continua **PARCIAL**. Este adendo atualiza a distinção Web/Mobile e define pré-condições para uma migração nativa sem quebra de compatibilidade. Não encerra a auditoria.

## 5. Fontes de código examinadas

- `packages/supabase-client/src/auth-callback.ts`
- `packages/supabase-client/src/auth-callback.test.ts`
- `apps/mobile/src/features/auth/AuthContext.tsx`
- `apps/mobile/src/features/auth/mobile-supabase.ts`
- `docs/security/P0_04_AUTH_SESSION_TELEMETRY_AUDIT_V1.md`
