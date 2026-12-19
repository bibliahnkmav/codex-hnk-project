# P0-04 — Limite de callback PKCE no Web

**Status:** implementação proposta em PR; validação automatizada ainda pendente.  
**Escopo:** autenticação Web do Átrio e contrato compartilhado de parsing de callback.

## Achados confirmados no código

- O runtime Web configura `detectSessionInUrl: false` e processa o retorno explicitamente.
- O callback Web já utiliza `exchangeCodeForSession(code)` para códigos de autorização.
- O parser compartilhado também reconhecia `access_token` e `refresh_token` em query/fragment; o runtime Web aceitava esses valores por `setSession`.
- O mesmo parser é consumido pelo `HnkAuthProvider` Mobile, cujo fluxo atual processa deep links nativos com tokens.
- A sessão Web continua persistida em `localStorage`; esta alteração não muda essa arquitetura.

## Alterações propostas

1. Explicitar `flowType: 'pkce'` no cliente Supabase Web.
2. Acrescentar `parseWebAuthCallbackUrl`, que rejeita respostas com tokens sem devolver o material recebido.
3. Fazer o runtime Web aceitar somente `kind: 'code'` e concluir a sessão exclusivamente por `exchangeCodeForSession`.
4. Manter o parser nativo existente, sem alterar o fluxo Mobile nesta entrega.
5. Cobrir código PKCE, tokens em fragmento/query, erros e sessão incompleta em testes unitários.

## Limites deliberados

- O fluxo Mobile ainda aceita tokens em deep links. Migrá-lo exige validar o ciclo do verifier PKCE em links de confirmação, abertura no mesmo dispositivo e cenários de navegador externo; não foi presumido que o fluxo Web possa ser aplicado sem alterações ao Mobile.
- O token de sessão continua sob gestão do cliente Supabase e a persistência Web permanece em `localStorage`.
- Não foi implementado BFF/HttpOnly cookie, CSP, rotação arquitetural de sessão ou migração automática de sessões existentes.
- Esta mudança não constitui certificação contra XSS nem auditoria completa de logs, telemetria, deploy ou tráfego de produção.

## Validação

- Testes adicionados/atualizados no pacote `@hnk/supabase-client`.
- **Não executados nesta etapa:** testes, typecheck, build, browser QA, dispositivos móveis e fluxo E2E com provedor Supabase real.
- A aprovação/merge do PR não deve ser interpretada como validação operacional do fluxo.
