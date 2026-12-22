# Lucidity V2 — Ajuste arquitetural da Etapa 4B.2: consumidor estático separado V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA DE AJUSTE — AGUARDA APROVAÇÃO DO PROPRIETÁRIO
- **Base:** proposta 4B.2 V0.1 e DEC-2026-12-22-016
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Por que o ajuste é necessário

A implementação autorizada comprovou que a premissa “construir/exportar estaticamente o app `apps/web` existente” não é compatível com o conteúdo atual desse app.

O inventário do repositório identificou **23 Route Handlers** sob `apps/web/app/api/`. Os dois primeiros bloqueios efetivos do build foram:
- `/api/correspondences`
- `/api/research/artifacts`

Ambos declaram `runtime = 'nodejs'`, recebem `Request`, consultam query string e validam autorização por cabeçalho Bearer usando `HNK_RESEARCH_LAB_TOKEN`. Os demais handlers de pesquisa seguem o mesmo padrão de endpoints privados de runtime. Eles não são arquivos estáticos nem podem ser transformados em JSON congelado sem mudar a semântica de autenticação e acesso.

O Day 001 existente também contém uma experiência interativa de prática que usa cliente Supabase, sessão autenticada e operações de gravação. Isso é distinto da projeção pública Lucidity somente leitura.

O build chegou a:
- compilar Webpack com sucesso;
- concluir verificação TypeScript após declarações de tipos compatíveis;
- iniciar coleta de dados estáticos;
- falhar ao tentar exportar Route Handlers privados dinâmicos.

Portanto, a configuração `output: 'export'` e a presença de 23 endpoints privados Node no mesmo app são arquiteturalmente incompatíveis. Não se deve mascarar isso com `force-static`, remover autenticação, congelar respostas 401/404, excluir arquivos por truque de build ou desativar a verificação de tipos.

## 2. Recomendação

Criar um consumidor estático separado, dentro do mesmo repositório:

`apps/web-static/`

O app existente `apps/web` permanece preservado, com seus Route Handlers privados e experiência de prática. O novo `apps/web-static` será o consumidor público, somente leitura, exportável como arquivos estáticos e adequado a hospedagem estática.

### Responsabilidades

| Área | `apps/web` existente | `apps/web-static` novo |
|---|---|---|
| Route Handlers privados Node | Preservados | Nenhum |
| Autenticação/prática Supabase | Preservada | Não incluída nesta etapa |
| Projeção pública Lucidity | Não é fonte de autoridade | Consumidor somente leitura |
| SQLite/Store/Exporter Node | Nunca no browser | Nunca no browser |
| Build | Next app com runtime compatível com seus endpoints | Next `output: 'export'` |
| Publicação | Conforme arquitetura já existente | Somente projeção autorizada pelo manifesto |

## 3. Escopo proposto para concluir 4B.2-A

1. Manter lockfile completo e pin pnpm 12.22.0 já validados.
2. Criar esqueleto mínimo `apps/web-static`, com Next/React e configuração de export estático.
3. Adicionar página estática de Day 001 com título/contexto e painel legado `LEGACY_UNCLASSIFIED`, sem importar o fluxo Supabase interativo nem Route Handlers.
4. Reutilizar estilos/componentes somente quando isso não introduzir dependências de runtime ou APIs privadas; caso contrário, manter componente compartilhado pequeno e explicitamente tipado.
5. Usar o servidor estático de teste já criado, adaptando o diretório de exportação para `apps/web-static/out`.
6. Validar `basePath`, `trailingSlash`, build/export e E2E estático de base.
7. Preservar `apps/web` e seus endpoints; não mudar seu modelo de runtime nesta etapa.

## 4. Escopo proposto para 4B.2-B

1. Integrar `@hnk/lucidity-contract/v2-publication` no app estático.
2. Expor/consumir o schema público oficial Draft 2020-12 e validar digest antes de apresentar a projeção.
3. Incluir artefato de projeção inicial válido, com manifesto vazio e zero Records reais.
4. Exibir a camada Lucidity V2 separadamente do legado; preservar `LEGACY_UNCLASSIFIED` sem reclassificação.
5. Exibir ausência de campos como “não disponibilizado”, sem inferência.
6. Implementar estados de projeção vazia, válida, ausente, incompatível e digest inválido com falha fechada.
7. Testes, typecheck, build/export, E2E, documentação e CI.

## 5. Alternativas rejeitadas

- **Adicionar `dynamic = 'force-static'` aos Route Handlers:** congelaria resultados que dependem de cabeçalhos Bearer e parâmetros de requisição; altera semântica e segurança.
- **Remover os 23 Route Handlers:** quebra funcionalidade privada já presente no app.
- **Ignorar erros de build/typecheck:** não demonstra export válido nem preserva contrato.
- **Criar API HTTP ou backend para sustentar a exportação:** contradiz o escopo somente estático desta etapa.

## 6. Limites preservados

- Nenhum Record real será publicado; manifesto permanece vazio.
- Nenhuma escrita, revisão, decisão de autoridade ou edição de publicação pela UI.
- Nenhum acesso SQLite/Store/Node no browser.
- Nenhum endpoint HTTP novo.
- Nenhuma alteração de Record/Event V0.3, Store, Bridge ou Telemetry.
- Nenhuma migração V1, dual-write, rollout ou desativação V1.
- Nenhuma alteração da Etapa 5, que permanece não autorizada.
- Nenhum outro repositório ou projeto será alterado.

## 7. Estado da execução já realizada

- DEC-016 formalizou a autorização da Etapa 4B.2 V0.1.
- PR #109 integrou a formalização inicial.
- PR #110 contém trabalho em andamento, mas permanece sem merge.
- Lockfile de dois documentos validado: boot document com pin pnpm 12.22.0 e project document com 57 importadores; 765 pacotes/snapshots.
- Instalação congelada passou.
- Servidor estático: 3/3 testes aprovados.
- Build Webpack compilou e TypeScript concluiu após declarações.
- Export estático do `apps/web` falhou devido aos Route Handlers privados dinâmicos; E2E browser não foi executado.

## 8. Decisão solicitada

> **AS — Aprovo o ajuste arquitetural da Etapa 4B.2:** manter `apps/web` existente e seus 23 Route Handlers privados/Node e a experiência Supabase sem alteração funcional; criar `apps/web-static` como consumidor separado, somente leitura, exportável estaticamente, para a projeção pública Lucidity e o painel Day 001 legado; adaptar o pipeline build/export/E2E para esse novo app; preservar manifesto vazio e zero Records reais; concluir 4B.2-A e depois 4B.2-B. Nenhum endpoint HTTP novo, escrita, publicação real, alteração de Record/Event V0.3, Store, Bridge/Telemetry, migração V1, dual-write, rollout ou Etapa 5 fica autorizado.

A aprovação desta proposta ajusta somente a arquitetura de consumidor da Etapa 4B.2. Todas as demais restrições de DEC-016 permanecem vinculantes.
