# P0-04 — Decisão arquitetural para sessão Web

**Status:** decisão técnica proposta para revisão humana.  
**Base examinada:** `main` após PR #29, commit `987d44ddac402aa2b433fa856c59625fee9147d7`.  
**Escopo:** sessão de autenticação do Web; não abrange Vault/E2EE nem certificação de segurança.

## 1. Estado constatado

1. `apps/web/next.config.ts` define `output: 'export'`, portanto o build atual é uma exportação estática. Não há, no runtime Web examinado, Route Handler de callback nem middleware/proxy de sessão.
2. `apps/web/app/day-001/WebDay001Runtime.tsx` cria o cliente Supabase no navegador, com `persistSession: true`, `autoRefreshToken: true`, armazenamento customizado baseado em `window.localStorage` e `flowType: 'pkce'`.
3. O contexto não expõe mais `accessToken` como campo independente após PR #28, mas ainda disponibiliza o cliente Supabase autenticado aos consumidores React. Código executado na mesma origem continua podendo invocar APIs do cliente e, sob condições de XSS, obter acesso à sessão.
4. PR #29 restringiu o callback Web ao código PKCE. Isso não altera o armazenamento da sessão após a troca.
5. `apps/web/vercel.json` declara framework, instalação e comando de build, mas não contém regras explícitas de headers de segurança.
6. Não foi constatado no repositório um backend Web/BFF dedicado para emitir cookies HttpOnly. A configuração e os headers efetivos do domínio publicado não foram verificados nesta auditoria.

## 2. O que cada arquitetura oferece

| Alternativa | Vantagem | Limite/custo |
|---|---|---|
| SPA estática + Supabase JS + localStorage | Compatível com exportação atual; baixa complexidade; sessão sobrevive a recargas | Tokens/sessão ficam acessíveis ao JavaScript da origem; XSS pode comprometer a sessão |
| SPA estática + sessionStorage ou memória | Reduz persistência após fechar aba ou recarregar, conforme opção | Não torna tokens inacessíveis a XSS; piora continuidade e pode exigir novo login; não equivale a HttpOnly |
| BFF/SSR + cookies HttpOnly | JavaScript não lê diretamente o cookie HttpOnly; permite validar sessão no servidor e reduzir exposição do token no cliente | Exige abandonar a exportação estática integral, implantar runtime server-side/Functions, adaptar autenticação, APIs, callbacks, CSRF e deploy |

**Nota:** mover o token de localStorage para sessionStorage ou IndexedDB não é uma fronteira contra XSS. São escolhas de persistência/UX, não substitutos para isolamento do JavaScript.

## 3. Recomendação em duas etapas

### Etapa A — manter a arquitetura atual enquanto o produto permanece estático

- Manter PKCE e o cliente Supabase público no navegador; nunca inserir chave `service_role` ou segredo no bundle.
- Não anunciar a sessão atual como protegida por HttpOnly.
- Reduzir o número de módulos que recebem o cliente Supabase: preferir APIs de domínio estreitas para novas funcionalidades, sem uma refatoração ampla e arriscada nesta etapa.
- Auditar o uso de HTML não confiável, dependências, scripts de terceiros e pontos de injeção antes de definir uma CSP estrita.
- Definir e validar headers de segurança no hosting (CSP compatível com Next/Vercel, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`/proteção contra framing e Permissions Policy). A política deve ser testada contra os recursos reais; não copiar uma CSP genérica que possa quebrar o app.
- Confirmar em ambiente publicado os headers, domínios permitidos no Supabase, URLs de callback, cookies auxiliares e ausência de tokens em logs/telemetria.
- Manter Vault e texto privado fora do browser até que os gates E2EE já definidos sejam atendidos.

### Etapa B — se HttpOnly for requisito de segurança do produto

Tratar BFF/SSR como projeto arquitetural separado, com PRs e gates próprios:

1. Decidir formalmente que o Web deixará de ser exportação exclusivamente estática; manter pré-renderização das páginas públicas quando possível.
2. Definir hospedagem server-side/Functions e ambientes de preview/produção, segredos e rollback.
3. Implementar integração server-side Supabase apropriada (por exemplo, `@supabase/ssr`), cookies `HttpOnly`, `Secure`, `SameSite` e escopo de domínio/path restrito.
4. Implementar callback PKCE server-side e troca do code pelo servidor; não retornar access/refresh tokens ao JavaScript.
5. Proteger mutações contra CSRF e validar sessão/autorização no servidor em cada endpoint; RLS continua necessário no banco.
6. Remover gradualmente o cliente autenticado do contexto browser, migrando chamadas para endpoints de domínio; definir quais operações podem continuar públicas.
7. Testar login, cadastro/confirmação, recuperação, refresh, logout, expiração, abas concorrentes, links externos, CSRF, redirects e políticas de cache.
8. Fazer migração e invalidação de sessões existentes de forma explícita, com janela de rollback e sem registrar credenciais.

## 4. Decisão proposta

**Não migrar agora para HttpOnly nem alterar `output: 'export'` neste PR.** A evidência atual não mostra um runtime server-side Web que possa emitir e validar cookies. Fazer a troca parcial criaria uma promessa falsa de proteção ou quebraria a autenticação.

**Aprovar como direção de curto prazo:** SPA estática + PKCE, endurecimento de headers/hosting e redução gradual da exposição do cliente em componentes.  
**Reservar para decisão posterior:** BFF/SSR com cookies HttpOnly, caso o requisito de segurança/risco justifique o custo de abandonar a exportação estática integral.

## 5. Gates antes de declarar P0-04 resolvido

- [ ] Confirmar os headers efetivos no domínio de produção e previews.
- [ ] Revisar scripts/terceiros, dependências e superfícies de XSS.
- [ ] Validar configuração de redirect URLs, PKCE e logs do callback em ambiente real.
- [ ] Testar sessão, refresh, logout, expiração e comportamento entre abas.
- [ ] Registrar a decisão humana sobre manter SPA estática ou financiar migração BFF/SSR.
- [ ] Se BFF/SSR for escolhido, completar os testes de segurança e operação antes de liberar.

## 6. Fora do escopo / não comprovado

Esta revisão é estática, baseada no código do repositório. Não prova a configuração efetiva de Vercel, headers servidos, tráfego, logs, telemetria, CSP ativa, ausência de XSS, nem segurança global do Supabase. Não executa testes, build, typecheck ou QA. P0-04 permanece **parcial** até os gates acima serem demonstrados.
