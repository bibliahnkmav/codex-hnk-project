# Lucidity V2 — Proposta da Etapa 4B.2: consumidores e UI estática V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA DOCUMENTAL — AGUARDA AUTORIZAÇÃO ESPECÍFICA DE IMPLEMENTAÇÃO
- **Base normativa:** DEC-011 — Record/Event V0.3
- **Base de publicação:** DEC-015 — Etapa 4B.1
- **Etapa anterior:** 4B.1 concluída e integrada pelo PR #107
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Objetivo

Integrar a projeção pública Lucidity V2 ao consumidor Web do CODEX-HNK, mantendo o aplicativo como consumidor estático e não como autoridade de domínio. A integração deverá demonstrar o caminho completo entre o artefato de publicação aprovado, a Read API browser-safe e o painel Day 001, sem conexão com SQLite, sem endpoint HTTP e sem escrita de registros.

A proposta cobre exclusivamente o consumidor Web do próprio CODEX-HNK e a recuperação do pipeline de build/export/E2E que hoje impede a validação do aplicativo.

**Este documento é proposta. O AS recebido nesta conversa autorizou sua elaboração, não a implementação da Etapa 4B.2.**

## 2. Evidências revalidadas no HEAD da main

### 2.1 Read API e contrato de publicação disponíveis

A Etapa 4B.1 foi integrada pelo PR #107, merge commit `6ea02cd9a8e1e2b034ffeff6fccd5c51ba846b23`. O CI Lucidity V2 na main concluiu SUCCESS (run 51080644725).

O pacote `@hnk/lucidity-contract` já oferece:
- subpath `./v2-publication`, browser-safe, sem imports Node/SQLite;
- subpath `./v2-publication-exporter`, exclusivo para Node e exportação offline;
- schema de projeção pública `lucidity-public-projection-v0.1.schema.json`;
- manifesto de publicação `lucidity-publication-manifest-v0.1.schema.json`;
- Read API assíncrona com verificação SHA-256 via Web Crypto, consulta por ID, filtros permitidos e paginação;
- manifesto de exemplo vazio, sem autorização implícita para publicar registros.

A Read API recebe um validador de schema como dependência. O consumidor Web deverá fornecer um validador Draft 2020-12 real, compilado a partir do schema oficial; não basta verificar somente o digest.

### 2.2 Estado do app

- `apps/web/next.config.ts` define `output: 'export'`, `trailingSlash: true` e `basePath` configurável.
- `apps/web/package.json` usa Next 16.3.3 e React 19.2.3, mas ainda não declara `@hnk/lucidity-contract` como dependência.
- `next.config.ts` também não inclui `@hnk/lucidity-contract` em `transpilePackages`.
- `apps/web/app/day-001/page.tsx` entrega `LucidityPanel state="LEGACY_UNCLASSIFIED"`.
- `apps/web/app/day-001/LucidityPanel.tsx` identifica explicitamente “Camada de Lucidez · V1” e apresenta o legado como não classificado. Esse comportamento deve ser preservado: não converter o legado em Record V2 nem inferir proveniência, revisão ou autoridade.

### 2.3 Falha real do pipeline de dependências

O arquivo `pnpm-lock.yaml` existe no HEAD, porém seu conteúdo atual apresenta somente o importador raiz `.` e resolução da ferramenta pnpm. Não contém importadores dos projetos do workspace. O repositório declara 57 projetos de workspace.

O workflow Day 001 E2E executa `pnpm install --frozen-lockfile` e o log real do run 51080644834 registra:
- `Scope: all 57 workspace projects`;
- `ERR_PNPM_NO_LOCKFILE`;
- instalação congelada interrompida antes do build.

Portanto, a formulação anterior “arquivo ausente” é imprecisa: o arquivo está presente, mas não é um lockfile completo/aceitável para a instalação congelada do workspace.

Já existe `.github/workflows/regenerate-pnpm-lockfile.yml`, com execução manual, que gera um lockfile e publica um artefato temporário. O fluxo atual é diagnóstico: não valida a instalação congelada de todo o workspace e não integra automaticamente o resultado à main. A proposta prevê gerar, revisar, validar e versionar o lockfile completo antes de depender dele no E2E.

### 2.4 Incompatibilidade entre export estático e servidor E2E

O app usa `output: 'export'`, mas `.github/workflows/day001-web-e2e.yml` tenta iniciar o resultado com `next start`. O fluxo falha antes de alcançar essa etapa por causa do lockfile; portanto, a incompatibilidade do servidor ainda não foi exercitada no CI atual.

O build estático deve ser servido como arquivos exportados (diretório `out`), com suporte a rotas com `trailingSlash` e ao `basePath`. Não se deve trocar a arquitetura para servidor Next dinâmico apenas para fazer o E2E passar.

## 3. Arquitetura recomendada

### 3.1 Caminho de dados

`SQLite operacional → exportador offline 4B.1 → projeção JSON aprovada → build estático Web → LucidityPanel`

- O Store SQLite continua sendo fonte operacional e permanece fora do browser.
- O exportador Node-only não será importado por `apps/web`.
- O app consome somente a projeção JSON produzida pelo exportador da Etapa 4B.1.
- O app valida schema e digest antes de consultar a projeção.
- O app não recebe manifesto de escrita, comandos de Store, Bridge ou Telemetry para alterar registros.
- Nenhum endpoint HTTP ou serviço persistente será introduzido.

### 3.2 Localização e ciclo do artefato

Proposta: manter o artefato de consumo em `apps/web/data/lucidity-public-projection.json` (ou caminho equivalente definido na implementação), versionado no GitHub.

O arquivo deverá ser produzido pelo exportador oficial da Etapa 4B.1; não deverá ser editado manualmente nem montado a partir de Records integrais. O commit de origem, digest lógico, digest do manifesto, versão da projeção e digest final deverão permanecer verificáveis.

**Primeira integração sem publicação de conteúdo real:**
- usar manifesto vazio;
- gerar projeção válida com zero Records;
- demonstrar no app o estado “nenhum registro consta na projeção pública”;
- não adicionar entradas reais ao manifesto nem publicar testemunhos, payloads, notas ou fontes protegidas.

A geração e inclusão de qualquer Record real exige decisão de publicação própria e explícita, conforme DEC-015. A autorização de integração da UI não equivale a autorização de divulgação de conteúdo.

### 3.3 Validação de schema no build

A Read API exige `validateProjection`. A proposta recomenda:
- exportar o schema V0.1 por subpath público e estável do pacote de contrato, ou importá-lo por caminho de pacote formalmente suportado;
- usar Ajv 8 com suporte Draft 2020-12 como dependência direta e declarada do consumidor Web;
- compilar o schema oficial no lado servidor/build e fornecer o validador à Read API;
- manter a leitura no Server Component/build estático, sem enviar Ajv desnecessariamente ao bundle de browser;
- bloquear o build se o schema, a versão ou o digest não forem válidos.

Não criar uma validação paralela baseada em verificações manuais incompletas. O schema da Etapa 4B.1 permanece fonte do contrato público.

### 3.4 Painel Day 001

A integração deverá preservar o painel legado e adicionar uma apresentação separada da projeção pública.

O painel deve distinguir explicitamente:
- **Legado:** conteúdo anterior à classificação Lucidity, ainda `LEGACY_UNCLASSIFIED`; não converter automaticamente em Record V2.
- **Revisão:** mostrar o valor publicado, se o campo estiver presente; ausência significa “não disponibilizado na projeção”, não “não revisado”.
- **Autoridade:** mostrar o valor publicado, se presente; nunca inferir aprovação a partir da publicação.
- **Publicação:** presença na projeção significa que o registro foi incluído no artefato público vigente; ausência significa que ele não consta nessa projeção.
- **Ciclo de vida:** mostrar somente o campo explicitamente liberado.
- **Origem e integridade:** apresentar versão da projeção e referência/digest de origem de modo legível, sem expor banco ou dados não autorizados.

A UI não poderá:
- aprovar cânone, rever evidência ou alterar autoridade;
- editar manifesto ou registrar revogação;
- transformar experiência, interpretação ou testemunho em evidência;
- preencher campos ausentes por inferência;
- apresentar estado não publicado como se fosse rejeição, falsidade ou ausência ontológica.

### 3.5 Estados visuais e falha segura

Estados mínimos:
1. projeção válida com zero registros;
2. projeção válida com registros liberados;
3. versão de schema/projeção incompatível;
4. digest inválido;
5. artefato ausente ou JSON malformado;
6. campo opcional não incluído na allowlist;
7. nenhum resultado para filtro/pesquisa.

A validação inválida deve bloquear a geração do build. A UI não deve tentar “corrigir” ou ignorar um digest inválido. O estado vazio é válido e distinto de erro.

## 4. Plano de execução proposto

### 4B.2-A — Recuperar instalação reproduzível e gate estático

1. Executar o workflow diagnóstico de regeneração do lockfile.
2. Revisar o artefato e confirmar importadores para todos os projetos do workspace (atualmente 57), dependências e resolução compatíveis com pnpm 12.1.0.
3. Validar em ambiente limpo `pnpm install --frozen-lockfile`; se falhar, corrigir a resolução antes de integrar o lockfile.
4. Versionar o lockfile completo em alteração isolada e rastreável.
5. Alterar o workflow Day 001 para executar build/export estático e servir o diretório exportado com servidor estático compatível com `basePath` e `trailingSlash`; remover `next start` desse fluxo.
6. Executar E2E atual sem alterações de comportamento do produto, comprovando que o gate de infraestrutura está verde antes da integração Lucidity.

### 4B.2-B — Consumidor Lucidity V2 no app

1. Adicionar `@hnk/lucidity-contract` como dependência direta do app e incluir o pacote em `transpilePackages`, caso o build confirme essa necessidade.
2. Expor o schema público V0.1 por subpath estável e consumir o schema oficial.
3. Declarar validador Draft 2020-12 como dependência direta de build do app; não depender de instalação temporária ou dependência transitiva.
4. Adicionar o artefato JSON público gerado pelo exportador oficial com manifesto vazio e zero Records reais.
5. Implementar carregamento/validação no lado servidor durante a geração estática.
6. Integrar os dados validados ao painel Day 001 sem remover nem reinterpretar o bloco legado.
7. Adicionar testes de contrato do consumidor, estados vazios, campos ausentes, versão inválida, digest adulterado e ausência de dados fora da projeção.
8. Atualizar E2E para verificar o estado legado preservado, a projeção vazia válida e o comportamento de falha segura.
9. Executar typecheck, testes, build/export e E2E em CI.
10. Publicar relatório e atualizar plano, índice central e histórico de chat.

Os blocos A e B são sequenciais dentro da proposta. Não iniciar B enquanto a instalação congelada e o E2E estático de base não estiverem verdes.

## 5. Critérios de aceite

- Lockfile completo, revisado e versionado; instalação congelada de todos os 57 projetos funciona em runner limpo.
- Workflow executa build/export e serve os arquivos estáticos, sem `next start`.
- `basePath` e `trailingSlash` funcionam no servidor de teste e no E2E.
- App importa apenas Read API browser-safe; nenhum import do Store, SQLite, exporter Node ou módulo Node entra no bundle Web.
- Schema V0.1 oficial e digest são validados antes de exibir dados.
- Projeção inicial é válida e contém zero Records reais.
- Painel legado permanece `LEGACY_UNCLASSIFIED` e claramente identificado como legado.
- Campos ausentes são apresentados como não disponibilizados, sem inferência.
- A UI não tem operações de escrita, revisão, autoridade ou publicação.
- Nenhum dado fora da projeção aparece em HTML, JSON, bundle, sourcemap ou artefato exportado.
- Typecheck, testes, build/export e E2E concluem SUCCESS.
- Relatório, plano, índice e histórico de chat registram os SHAs e evidências.

## 6. Fora do escopo

- Publicar Records reais ou alterar o manifesto para incluir registros reais.
- Alterar Record/Event V0.3, SQLite Store, Bridge ou Telemetry.
- Criar endpoints HTTP, API dinâmica, backend ou serviço externo.
- Escrever no Store, revisar evidências, aprovar/revogar autoridade ou editar publicação pela UI.
- Migrar V1, dual-write, rollout ou desativar V1.
- Reclassificar o conteúdo legado Day 001.
- Alterar outros painéis, dias, consumidores ou repositórios.
- Alterar o conteúdo bíblico ou projetos HNK não relacionados.

## 7. Riscos e decisões reservadas

| Tema | Risco | Tratamento |
|---|---|---|
| Lockfile incompleto | Instalação congelada falha antes do build. | Regenerar, revisar todos os importadores e testar em runner limpo antes de integrar. |
| Export estático | `next start` não serve o diretório exportado. | Servidor estático de teste, preservando `output: 'export'`. |
| Validação no consumidor | Digest sem validação de schema não basta. | Ajv Draft 2020-12 com schema oficial no build. |
| Browser bundle | Importar pacote Node pode introduzir SQLite/Node. | Usar exclusivamente subpath browser-safe e auditar dependências do bundle. |
| Publicação | Integração da UI pode ser confundida com consentimento para publicar. | Artefato inicial vazio; Records reais exigem decisão separada. |
| Legado | Conversão automática pode inventar proveniência/autoridade. | Preservar `LEGACY_UNCLASSIFIED` e separar legado de Records V2 publicados. |
| Falha de integridade | UI poderia exibir conteúdo adulterado. | Build falha fechado; sem fallback que ignore digest. |

## 8. Texto de decisão submetido

> **Proposta — AUTORIZAR SOMENTE ETAPA 4B.2:** autorizo a recuperação do pipeline Web (lockfile completo e instalação congelada, build/export estático e servidor E2E compatível), a integração do consumidor Web com a Read API browser-safe Lucidity V2 e schema público oficial, a apresentação no painel Day 001 preservando o legado `LEGACY_UNCLASSIFIED`, a inclusão de projeção inicial válida com manifesto vazio e zero Records reais, testes, documentação e CI. A UI não terá escrita, revisão, aprovação de autoridade ou edição de publicação. Não autorizo publicar Records reais, alterar o manifesto para liberá-los, acessar SQLite no browser, criar API HTTP, modificar Record/Event V0.3, Store, Bridge/Telemetry, migrar V1, dual-write, rollout, desativar V1 ou alterar outros projetos. Qualquer publicação real exige decisão humana independente; a Etapa 5 exige autorização própria.

## 9. Estado e próximo gate

- Etapa 4B.1: concluída e integrada na main pelo PR #107; CI Lucidity V2 SUCCESS.
- Etapa 4B.2: proposta documental publicada; aguarda AS específico de implementação.
- Etapa 5: não autorizada.
- F-01: permanece aberto até a integração sistêmica e conformidade dos consumidores serem comprovadas.

**Recomendação:** aprovar a Etapa 4B.2 com o escopo e os critérios acima. A primeira entrega deve recuperar o pipeline reproduzível; depois, conectar o consumidor estático. O repositório continua sendo a fonte de contratos e conteúdo, e o app permanece apenas consumidor.
