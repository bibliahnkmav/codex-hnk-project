# CHAT-2026-12-22-044 — Lucidity V2 Etapa 4B.1: autorização e implementação

- **Data:** 2026-12-22
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Etapa:** Lucidity V2 — 4B.1
- **Estado do registro:** PUBLICADO; implementação em validação
- **Autorização:** AS explícito do proprietário nesta conversa
- **Decisão formal:** DEC-2026-12-22-015

## 1. Pedido e decisão

O proprietário aprovou somente a implementação da Etapa 4B.1: Read API de domínio sem escrita, schema de projeção pública, manifesto explícito por Record/campo, exportador offline determinístico e fail-closed, fixtures, testes, documentação e CI.

A autorização não cobre UI, consumidores, endpoints HTTP, escrita no Store, migração V1, dual-write, rollout, Etapa 4B.2 ou Etapa 5.

## 2. Base arquitetural preservada

A proposta 4B V0.1 identificou app Next com `output: 'export'`, ausência de consumo Lucidity V2 pelo app, Store operacional SQLite local e risco de publicar dados sem consentimento/direitos. A decisão preserva a separação entre autoridade canônica e permissão de divulgação. O SQLite continua fonte operacional; o GitHub recebe apenas projeções explicitamente autorizadas.

## 3. Implementação preparada na branch

Branch: `feat/lucidity-v2-stage4b1-publication`

Artefatos:
- `docs/governance/DEC-2026-12-22-015-LUCIDITY-V2-STAGE4B1-AUTHORIZATION.md`
- `packages/lucidity-contract/lucidity-public-projection-v0.1.schema.json`
- `packages/lucidity-contract/lucidity-publication-manifest-v0.1.schema.json`
- `packages/lucidity-contract/publication-manifest.v0.1.example.json` (vazio; fail-closed)
- `packages/lucidity-contract/src/v2-publication.mjs`
- `packages/lucidity-contract/src/v2-publication.d.mts`
- `packages/lucidity-contract/src/v2-publication.test.mjs`
- export subpath `@hnk/lucidity-contract/v2-publication` e script de teste dedicado
- etapa de teste adicionada ao workflow Lucidity V2
- README do pacote atualizado
- plano e índice central atualizados

## 4. Regras implementadas

1. Manifesto exige ID exato, digest atual, allowlist de campos e decisão humana completa.
2. Nenhuma entrada ativa significa nenhum Record publicado.
3. Revogação com decisão, responsável, data e motivo impede publicação; conflito entre revogação e entrada ativa falha.
4. Exportador abre backup SQLite em modo read-only, rejeita sidecars WAL/SHM, verifica integrity_check, valida Record/Event e replay integral, compara digest do Record e gera projeção determinística.
5. A projeção contém somente campos autorizados, identificador do Record e metadados de origem/manifesto/integridade.
6. Read API valida schema/digest antes de fornecer busca por ID, filtros permitidos e paginação limitada; não importa o Store nem oferece escrita.
7. Os schemas Record/Event V0.3 e o Store existente não foram modificados.

## 5. Validação pendente

A branch ainda precisa de execução do workflow GitHub Actions, leitura dos jobs e correção de eventuais falhas. Até CI SUCCESS, não declarar a Etapa 4B.1 concluída.

## 6. Limites e próximo gate

Nenhum arquivo de UI/consumidor foi alterado. Não há endpoint HTTP, migração, dual-write, rollout ou publicação de dados reais. O manifesto de exemplo está vazio. A publicação de qualquer Record exige decisão humana real e digest atualizado.

4B.2 e Etapa 5 continuam sem autorização. F-01 permanece aberto até prova de conformidade sistêmica e dos consumidores.


## 7. Ajustes após a primeira execução de CI

A primeira execução da suíte identificou que o backup online SQLite pode manter arquivos WAL/SHM auxiliares e que a abertura/fechamento read-only pode alterar a presença do sidecar após a leitura. Em vez de usar bytes físicos do arquivo SQLite como digest de origem, o contrato foi refinado: o digest do snapshot é calculado sobre a lista canônica e ordenada dos Records explicitamente selecionados e seus históricos completos de Events. Isso mantém determinismo mesmo quando ocorre checkpoint WAL e evita ler/publicar Records não selecionados.

A revisão arquitetural também separou a API de leitura em módulo browser-safe (v2-publication-read.mjs), sem imports Node/SQLite, usando Web Crypto SHA-256 de forma assíncrona. O exportador Node-only ficou isolado em v2-publication.mjs, exposto pelo subpath v2-publication-exporter. O subpath v2-publication agora aponta somente para a Read API browser-safe.

A suíte foi ampliada com teste de tipos para ambos os subpaths. A validação posterior está em execução; este registro não antecipa seu resultado.
