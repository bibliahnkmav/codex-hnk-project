# Lucidity V2 — Proposta da Etapa 4B: publicação de leitura, consumidores e UI V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA HISTÓRICA — 4B.1 CONCLUÍDA; 4B.2 DESDOBRADA EM PROPOSTA ESPECÍFICA
- **Base normativa:** DEC-011 (Record/Event V0.3)
- **Etapa anterior:** 4A e 4B.1 concluídas e integradas pelos PRs #106 e #107
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Objetivo

Conectar os registros Lucidity V2 aos consumidores do CODEX sem transformar o aplicativo em autoridade de domínio, sem acoplar a UI ao SQLite e sem exigir serviço externo. O repositório continua sendo a fonte versionada de contratos, regras, projeções publicadas e documentação; o app consome uma projeção pública e somente leitura.

A proposta cobre a definição de uma interface de leitura, um formato de publicação controlada e o consumo gradual pelo app. Não autoriza implementação ainda.

## 2. Evidência técnica revalidada no HEAD

1. O pacote `@hnk/lucidity-contract` exporta a raiz V1 e o subpath `./v2-store`; o Store é Node/SQLite e requer Node `>=22.21.0 <23`.
2. O Bridge V2 está disponível em `@hnk/lucidity-bridge/v2`; Telemetry V2 em `@hnk/lucidity-telemetry/v2`. A Etapa 4A foi integrada no PR #106.
3. `apps/web/next.config.ts` define `output: 'export'`, `trailingSlash: true` e `basePath` configurável. Portanto, a aplicação Web atual é exportada como site estático.
4. `apps/web/package.json` não declara `@hnk/lucidity-contract`, Bridge ou Telemetry como dependências; o app ainda não consome Lucidity V2.
5. `apps/web/app/day-001/page.tsx` entrega `LucidityPanel` com `LEGACY_UNCLASSIFIED`; `LucidityPanel.tsx` declara explicitamente “Camada de Lucidez · V1” e não lê Record/Event V2.
6. O workflow Day 001 Web E2E falhou antes do build: o `pnpm-lock.yaml` existente contém somente o importador raiz e não representa os 57 projetos do workspace; `pnpm install --frozen-lockfile` reporta `ERR_PNPM_NO_LOCKFILE`. O workflow também usa `next start` apesar de `output: 'export'`; essa segunda incompatibilidade ainda não foi alcançada no CI.

**Consequência arquitetural:** não é apropriado colocar API HTTP dinâmica ou conexão SQLite diretamente no app Next atual. O modo `output: 'export'` não oferece runtime de servidor para rotas dinâmicas e o browser não deve abrir banco SQLite operacional. A proposta adota leitura estática, versionada e reproduzível.

## 3. Recomendação: dividir 4B em dois incrementos

- **4B.1 — Read API + publicação controlada:** definir contrato de consulta e projeção pública, ferramenta de exportação offline, manifesto de publicação e testes. Não altera UI nem consome a projeção no app.
- **4B.2 — Consumidores + UI estática:** conectar o app e os consumidores internos à projeção publicada, atualizar o painel Day 001 e validar build/export/E2E.

Essa divisão mantém progresso do repositório independente da UI e permite provar primeiro a fronteira de dados. Recomendo autorizar inicialmente apenas 4B.1; 4B.2 terá gate próprio após a prova de exportação e revisão de privacidade/publicação.

## 4. Arquitetura proposta

### 4.1 Fonte operacional e projeção publicada

- `LuciditySqliteStore` permanece fonte operacional para gravação e replay V2.
- O banco SQLite, WAL, SHM e backups integrais não serão publicados no GitHub nem entregues ao browser.
- Uma ferramenta offline lê um backup consistente ou uma cópia fechada do Store, valida Records/Events e gera uma projeção pública JSON determinística.
- A projeção contém apenas campos explicitamente permitidos para leitura pública; não replica automaticamente payloads integrais de Claim Dossier, testemunhos, notas privadas ou referências protegidas.
- A saída é artefato derivado e versionado, não substitui o Store, não é fonte de escrita e não altera histórico de eventos.
- A geração registra versão do exportador, commit de origem, digest do snapshot de entrada, instante de geração e digest da saída. Se a origem não puder ser identificada, a publicação falha fechada.

### 4.2 Manifesto de publicação independente de autoridade canônica

A publicação pública não pode ser inferida de `HNK_APPROVED`, `REVIEWED`, `canonRef` ou qualquer estado isolado. Autoridade canônica e permissão de divulgação são dimensões diferentes.

Proponho manifesto separado, assinado/confirmado por decisão humana competente, com:
- identificador e versão do manifesto;
- IDs exatos de Records liberados;
- escopo e campos permitidos por registro;
- decisão explícita de publicação, autor e data;
- justificativa, referência decisória e digest esperado;
- revogação/retirada explícita, sem apagar o histórico.

Ausência de entrada no manifesto significa **não publicar**. O exportador não escolhe registros por inferência e não amplia campos por padrão. Não incluir conteúdo pessoal, confidencial, sensível, protegido por direitos ou sem base de divulgação confirmada.

### 4.3 Read API de domínio

A interface de leitura proposta será uma biblioteca/contrato sem escrita, com operações equivalentes a:
- obter projeção publicada por `recordId`;
- listar registros publicados com filtros permitidos e paginação determinística;
- obter metadados de publicação e origem;
- validar integridade/digests da projeção.

Ela não expõe métodos de escrita do Store, não aceita decisões canônicas, não executa review e não modifica eventos. Não será API HTTP nesta etapa: a aplicação é estática e o repositório não precisa de servidor para avançar. Uma API HTTP futura exige decisão arquitetural e hospedagem persistente separadas.

### 4.4 Consumidor estático

- O app lê JSON versionado no build, por pacote de dados ou import estático.
- A UI apresenta claramente estado de revisão, autoridade e publicação como dimensões distintas.
- O painel Day 001 não converterá `LEGACY_UNCLASSIFIED` retroativamente em Record V2.
- Registros não publicados continuam ausentes do artefato público; UI não consulta SQLite nem contorna o manifesto.
- A UI não terá botões para aprovar cânone, rever evidências ou gravar no Store.

## 5. Escopo proposto por incremento

### 4B.1 — Read API e publicação controlada (primeiro gate)

1. Especificar schema de projeção pública separado dos schemas normativos Record/Event V0.3.
2. Especificar manifesto de publicação, allowlist de IDs e allowlist de campos.
3. Implementar exportador offline read-only, determinístico e fail-closed, com validação de origem, digest, revogação e ausência de dados não autorizados.
4. Implementar biblioteca de leitura sem escrita, com filtros/paginação determinísticos.
5. Criar fixtures positivas e negativas para publicação, privacidade, digest, retirada e integridade.
6. Documentar fluxo local de backup → exportação → revisão → publicação Git.
7. CI isolado para schema, exportador e Read API.
8. Relatório com cobertura, limites e amostra de projeção sanitizada.

**Não inclui:** alteração do app, endpoints HTTP, migração V1, escrita no Store, dual-write ou rollout.

### 4B.2 — Consumidores e UI (gate posterior)

1. Corrigir workflow de instalação do app sem inventar lockfile ou alterar dependências por conveniência; definir e aprovar estratégia reprodutível de dependências.
2. Adicionar somente a dependência de leitura/projeção pública ao app.
3. Consumir a projeção no build estático e validar ausência de registros não liberados.
4. Atualizar Day 001 `LucidityPanel` para distinguir legado, revisão, autoridade e publicação sem inferências.
5. Adicionar estados vazios, indisponibilidade, digest inválido e versão de projeção incompatível.
6. Build/export, typecheck, testes e E2E no CI do app.
7. Manter experiência V1 legada identificável e reversível.

A execução de 4B.2 só será proposta após 4B.1 demonstrar uma publicação segura e reproduzível.

## 6. Critérios de aceite de 4B.1

- A Read API não oferece escrita e não importa Store para o browser.
- O exportador lê somente backup consistente/cópia fechada e não modifica o banco.
- Apenas IDs explicitamente liberados no manifesto aparecem na projeção.
- Campos fora da allowlist nunca aparecem, mesmo que presentes no Record ou no dossier-fonte.
- Digest, origem, versão do exportador e manifesto são verificáveis.
- Retirada de publicação remove o registro da projeção seguinte e preserva histórico de decisão.
- Autoridade canônica não é usada como proxy de permissão de publicação.
- Fixtures negativas demonstram falha segura para manifesto ausente, digest divergente, registro inexistente, campo proibido e origem não verificável.
- CI do incremento passa e relatório é publicado.
- Nenhum arquivo da UI ou consumidor externo é alterado em 4B.1.

## 7. Fora do escopo geral de 4B

- APIs HTTP/dinâmicas e infraestrutura de servidor.
- Escrita, review ou aprovação canônica pela UI.
- Migração de registros V1, dual-write, rollout ou desativação V1.
- Alteração dos schemas normativos Record/Event V0.3 ou do Store sem decisão específica.
- Publicação automática de todo Record existente.
- Integração com outros repositórios.
- Alterações em conteúdo bíblico ou em outros projetos HNK.

## 8. Riscos e decisões reservadas

| Tema | Risco | Tratamento proposto |
|---|---|---|
| Store local SQLite | Não é sincronizado em tempo real com GitHub; backup precisa ser consistente. | Exportação offline explícita e auditável. |
| Site estático | Não suporta API dinâmica no runtime atual. | Artefato JSON versionado no build. |
| Privacidade/direitos | Records podem apontar para fontes ou testemunhos restritos. | Manifesto allowlist por registro/campo; fail-closed. |
| Autoridade x publicação | HNK_APPROVED não significa automaticamente publicável. | Decisões independentes. |
| Pipeline Web | E2E atual falha antes do build por ausência de lockfile. | Corrigir como pré-condição de 4B.2; não bloquear 4B.1. |
| Crescimento do JSON | Projeção pode ficar grande. | Paginação/particionamento determinístico e limite de tamanho, definidos por evidência. |

## 9. Texto de decisão submetido

> **Proposta — AUTORIZAR SOMENTE ETAPA 4B.1:** autorizo a especificação e implementação de uma Read API de domínio sem escrita, schema de projeção pública, manifesto explícito de publicação por ID/campo, exportador offline determinístico e fail-closed, fixtures, testes, documentação e CI. O Store SQLite permanece fonte operacional; nenhum banco integral, backup, payload privado ou registro sem liberação explícita será publicado. Autoridade canônica e permissão de divulgação permanecem independentes. Não autorizo nesta etapa alterações de UI, consumidores, endpoints HTTP, escrita no Store, migração V1, dual-write, rollout ou alteração dos schemas Record/Event V0.3. A Etapa 4B.2 e a Etapa 5 exigem autorização própria.

## 10. Estado e próximo gate

- Etapas 1–3: concluídas.
- Etapa 4A: concluída e integrada na main pelo PR #106.
- Etapa 4B.1: concluída e integrada pelo PR #107; CI SUCCESS.\n- Etapa 4B.2: proposta específica publicada em `LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`; aguarda AS de implementação.
- Etapa 4B.2: não autorizada — consumidores e UI.
- Etapa 5: não autorizada — migração e rollout.
- F-01: permanece aberto até a integração sistêmica e a conformidade dos consumidores serem demonstradas.

**Atualização de estado:** a 4B.1 foi concluída pelo PR #107. A proposta original permanece como registro histórico da divisão de escopo; a proposta específica da 4B.2 está em `LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`. A 4B.2 aguarda decisão própria.
