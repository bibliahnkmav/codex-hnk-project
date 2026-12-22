# Relatório de implementação — Lucidity V2 Etapa 4B.1
## Read API e publicação controlada

- **Data:** 2026-12-22
- **Estado:** CONCLUÍDA NO ESCOPO AUTORIZADO — CI APROVADO
- **Decisão:** DEC-2026-12-22-015
- **Pull request:** [#107 — Lucidity V2 Stage 4B.1](https://github.com/bibliahnkmav/codex-hnk-project/pull/107)
- **Merge commit:** `6ea02cd9a8e1e2b034ffeff6fccd5c51ba846b23`
- **Branch:** `feat/lucidity-v2-stage4b1-publication`
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Resultado executivo

A Etapa 4B.1 foi implementada e integrada à `main`. O incremento entrega uma Read API de domínio sem escrita, dois schemas aditivos independentes de Record/Event V0.3, manifesto de publicação por Record/campo, exportador offline read-only, fixtures/testes, documentação e CI.

Nenhum Record real foi liberado ou publicado. O manifesto de exemplo permanece vazio. A publicação continua dependente de uma decisão humana explícita para cada Record e cada conjunto de campos.

## 2. Artefatos publicados

### Contratos e manifesto
- `packages/lucidity-contract/lucidity-public-projection-v0.1.schema.json`
- `packages/lucidity-contract/lucidity-publication-manifest-v0.1.schema.json`
- `packages/lucidity-contract/publication-manifest.v0.1.example.json` — vazio por padrão.

### API e exportador
- `packages/lucidity-contract/src/v2-publication-read.mjs` — Read API browser-safe, sem imports Node ou SQLite; usa Web Crypto SHA-256.
- `packages/lucidity-contract/src/v2-publication-read.d.mts` — tipos públicos da Read API.
- `packages/lucidity-contract/src/v2-publication.mjs` — exportador Node-only e CLI offline.
- `packages/lucidity-contract/src/v2-publication-exporter.d.mts` — tipos do exportador.
- `packages/lucidity-contract/src/v2-publication.test.mjs` — testes de exportação e leitura.
- `packages/lucidity-contract/src/v2-publication-types.test.mts` — teste de tipos dos dois subpaths.
- `packages/lucidity-contract/package.json` — subpaths `./v2-publication` e `./v2-publication-exporter`, script de teste dedicado e typecheck atualizado.
- `packages/lucidity-contract/README.md` — fluxo operacional, uso e limites.
- `.github/workflows/lucidity-v2-contract-validation.yml` — gate automatizado da publicação e dos tipos.

### Governança e histórico
- `docs/governance/DEC-2026-12-22-015-LUCIDITY-V2-STAGE4B1-AUTHORIZATION.md`
- `docs/governance/chat-history/CHAT-2026-12-22-044-LUCIDITY-V2-STAGE4B1-IMPLEMENTATION.md`
- Plano Lucidity V2 V0.2 atualizado.
- Índice Central de Decisões atualizado.

## 3. Comportamento implementado

### 3.1 Manifesto e autorização de divulgação
Cada entrada ativa exige:
- `recordId` exato;
- digest SHA-256 esperado do Record;
- allowlist não vazia de campos conhecidos;
- referência decisória;
- responsável humano;
- data, escopo e justificativa.

IDs repetidos, campos duplicados ou desconhecidos, decisão incompleta, Record ausente e digest divergente bloqueiam a exportação. O manifesto vazio não publica nenhum Record.

A revogação exige data, responsável, referência decisória e motivo. Um Record não pode permanecer simultaneamente em entradas ativas e revogações. A retirada preserva a decisão no manifesto versionado e o histórico anterior permanece no Git.

### 3.2 Exportador offline
O exportador:
- abre a base SQLite informada em modo `readOnly: true`;
- executa `PRAGMA integrity_check`;
- valida Records e Events contra os schemas normativos V0.3 fornecidos;
- reconstitui o Record por replay integral e verifica sequência, versões, changeSet e digests;
- compara o digest atual do Record com o manifesto;
- lê somente IDs liberados e emite somente os campos autorizados;
- ordena IDs e campos para produzir saída determinística;
- calcula digest do manifesto e digest da projeção final;
- não grava no Store, não cria Events e não altera autoridade.

O digest `source.snapshotDigest` representa o conjunto canônico e ordenado dos Records explicitamente selecionados e seus históricos completos de Events. Não é hash dos bytes físicos do arquivo SQLite; essa definição evita que checkpoint/limpeza de WAL altere o digest lógico da mesma origem publicada.

### 3.3 Read API
O subpath `@hnk/lucidity-contract/v2-publication` é browser-safe e não importa módulos Node/SQLite. A fábrica é assíncrona porque verifica SHA-256 via Web Crypto.

Operações:
- obter um Record publicado por ID;
- listar Records publicados com filtros permitidos;
- paginação determinística por `limit/offset` (limite máximo 100);
- obter metadados da publicação;
- verificar schema e integridade da projeção.

A API devolve cópias defensivas e não expõe métodos de escrita, revisão ou decisão de autoridade.

O subpath Node-only `@hnk/lucidity-contract/v2-publication-exporter` expõe o exportador. O CLI recusa sobrescrever o arquivo de saída existente.

## 4. Evidência de validação

**CI principal: SUCCESS**

- [GitHub Actions — validação Lucidity V2 na main](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51080644725)
- [GitHub Actions — validação no PR #107](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51080421253)

| Suíte | Resultado |
|---|---:|
| Schemas Record/Event V0.3 e fixtures | 21 aprovados, 0 falhas |
| Núcleo V2 | 24 aprovados, 0 falhas |
| Registry/Event Store e recuperação | 15 aprovados, 0 falhas |
| Publicação, exportador e Read API | 10 aprovados, 0 falhas |
| TypeScript V2 + subpaths de publicação | aprovado |
| Job principal do workflow | SUCCESS |

Os 10 testes de publicação cobrem allowlist por ID/campo, manifesto vazio, decisão humana obrigatória, IDs/campos duplicados, campo desconhecido, revogação, digest divergente, Record inexistente, histórico Event adulterado, Read API, paginação, cópias defensivas e integridade da projeção.

### Suíte legada V1
A suíte informativa V1 apresentou 5 aprovações e 2 falhas conhecidas:
1. teste espera mensagem `approvedBy=TW`, mas o runtime rejeita primeiro a ausência de `canonDecision`;
2. fixture de HNK_APPROVED contém `approvedBy=TW`, mas não contém `canonDecision`.

Essas falhas pertencem ao baseline legado V1, já documentado. Permaneceram fora do escopo da Etapa 4B.1 e não bloquearam o gate V2.

### Workflow Day 001 Web E2E
O workflow [Day 001 Web E2E](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51080421415) falhou na etapa de instalação de dependências. O problema conhecido é que o `pnpm-lock.yaml` existente contém somente o importador raiz e não contém os importadores dos 57 projetos do workspace; `pnpm install --frozen-lockfile` reporta `ERR_PNPM_NO_LOCKFILE`. Build e E2E não foram executados. A correção é gerar, revisar e versionar um lockfile completo. Nenhum arquivo de UI ou consumidor foi alterado nesta etapa. A correção pertence ao gate próprio da Etapa 4B.2.

## 5. Limites e riscos remanescentes

- O manifesto é uma decisão humana versionada no Git; esta implementação não adiciona assinatura criptográfica nem identidade criptográfica do aprovador.
- O `sourceCommit` é informado pelo operador e validado quanto ao formato SHA; a ferramenta não consulta um serviço Git remoto para atestar sua existência.
- O vocabulário de campos públicos é fechado e escalar; campos não listados exigem revisão de contrato antes de qualquer ampliação.
- A integridade SHA-256 comprova consistência dos bytes/valores cobertos pelo digest, não consentimento, direitos autorais, veracidade ou legitimidade da divulgação.
- O exportador depende de backup online consistente ou cópia fechada; não deve ser apontado para banco em escrita concorrente.
- Não existe endpoint HTTP nem integração de consumidor nesta etapa.

## 6. Escopo preservado

Não foram alterados:
- schemas normativos Record/Event V0.3;
- SQLite Store e seu contrato de escrita;
- Bridge/Telemetry V2;
- runtime ou testes V1;
- UI, painel Day 001 ou consumidores;
- migração V1, dual-write, rollout ou desativação V1.

Não houve publicação de banco integral, backup, WAL/SHM, testemunhos ou payloads privados. Nenhum Record real foi publicado.

## 7. Estado e próximo gate

**Etapa 4B.1: CONCLUÍDA E INTEGRADA NA MAIN.**

- PR #107 merged.
- Merge commit: `6ea02cd9a8e1e2b034ffeff6fccd5c51ba846b23`.
- CI Lucidity V2 na main: SUCCESS.
- Manifesto de exemplo: vazio; zero Records publicados.

**F-01 permanece aberto** até que a integração sistêmica e a conformidade dos consumidores sejam demonstradas.

**Etapa 4B.2** (consumidores e UI estática) tem proposta específica publicada em `../architecture/LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md` e aguarda autorização própria de implementação. **Etapa 5** (migração/rollout) continua sem autorização.
