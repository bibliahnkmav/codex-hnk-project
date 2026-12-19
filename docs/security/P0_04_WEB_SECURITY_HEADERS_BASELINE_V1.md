# P0-04 — Baseline inicial de headers Web

**Status:** configuração versionada proposta; eficácia em produção ainda não verificada.  
**Escopo:** respostas servidas pelo projeto Web na Vercel. Não é certificação de segurança nem resolução integral de P0-04.

## 1. Alteração

O arquivo `apps/web/vercel.json` declara uma regra global para `/(.*)` com:

| Header | Valor | Objetivo |
|---|---|---|
| `Strict-Transport-Security` | `max-age=31536000` | Orientar o navegador a usar HTTPS para o host após uma resposta HTTPS. |
| `X-Content-Type-Options` | `nosniff` | Impedir interpretação de conteúdo com MIME diferente do declarado. |
| `X-Frame-Options` | `DENY` | Impedir que páginas sejam carregadas em frames. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limitar o referer enviado em navegação entre origens. |

A regra usa a propriedade `headers` de `vercel.json`, documentada pela Vercel para aplicar headers por padrão de caminho: https://vercel.com/docs/project-configuration/vercel-json

## 2. Limites deliberados

- **CSP não foi adicionada.** A política precisa ser construída após inventário de scripts, recursos, fontes, estilos, imagens, conexões e pontos de injeção efetivamente usados. Uma CSP improvisada pode quebrar autenticação ou funcionalidades e não deve ser tratada como proteção validada.
- **Permissions-Policy não foi adicionada.** O produto contém experiência vocal e não há inventário suficiente para negar globalmente permissões de microfone sem risco de regressão.
- HSTS não usa `includeSubDomains` nem `preload`: não há evidência documentada de que todos os subdomínios estejam sob controle e HTTPS.
- `X-Frame-Options: DENY` é uma postura inicial restritiva. Se houver requisito legítimo de incorporação, ele deve ser deliberado e testado antes de flexibilizar a política.

## 3. Verificações ainda necessárias

Após merge e deploy, verificar no domínio de produção e em preview:

1. Os quatro headers aparecem nas respostas HTML e nos recursos relevantes, sem duplicação ou sobrescrita.
2. O HTTPS e o comportamento HSTS são coerentes com os domínios efetivamente usados.
3. Login, cadastro/confirmação, callback PKCE, refresh, logout e navegação continuam funcionais.
4. A aplicação não depende de incorporação em iframe.
5. Os headers também são aplicados no caminho de deploy realmente usado pelo projeto.

A configuração versionada, isoladamente, não comprova que o deploy a aplicou. Não foram executados testes, typecheck, build, browser QA ou inspeção HTTP de produção nesta alteração.

## 4. Estado de P0-04

Esta alteração cobre somente uma primeira camada de headers. Permanecem pendentes: inventário XSS/dependências/terceiros, definição e teste de CSP, verificação dos headers servidos, revisão de redirect URLs e logs PKCE, testes do ciclo de sessão e decisão humana final sobre a arquitetura SPA ou eventual BFF/SSR. O P0-04 continua **parcial**.
