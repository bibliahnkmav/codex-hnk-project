# DEC-2026-12-22-013 — Autorização da Etapa 3 Lucidity V2 e decisão de armazenamento

- **Data:** 2026-12-22
- **Estado:** APROVADA PELO PROPRIETÁRIO — AS
- **Base normativa:** DEC-2026-12-22-011 (Lucidity V2 Record/Event V0.3)
- **Base de implementação:** DEC-2026-12-22-012 (Etapas 1 e 2); proposta Stage 3 V0.1
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Decisão e autorização

O proprietário respondeu `AS` à proposta específica da Etapa 3. Fica autorizada a implementação delimitada de Registry e Event Store Lucidity V2, incluindo:

- unicidade transacional de `recordId` e `eventId` no escopo de um store;
- persistência local transacional;
- append-only de Events;
- gravação atômica Record+Event;
- controle de versão, sequência, changeSet e digests;
- concorrência e idempotência;
- replay e verificação de integridade;
- snapshots/checkpoints verificáveis sem eliminação do histórico;
- testes, documentação e CI isolados V2.

Esta decisão não autoriza Etapas 4 ou 5, Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla, rollout ou desativação V1.

## 2. Decisão de backend

### 2.1 Seleção

Adotar SQLite embutido por meio da API nativa `node:sqlite` do Node.js, usando `DatabaseSync`, como backend local de referência para a Etapa 3.

### 2.2 Fundamentos

- Não exige servidor, conta SaaS, serviço externo ou processo de banco separado.
- Armazena registry, estado corrente, eventos, chaves idempotentes e checkpoints no mesmo banco.
- SQLite oferece transações ACID e bloqueio de escrita entre conexões/processos que compartilham o mesmo arquivo, sujeitos às garantias do sistema de arquivos.
- Permite backup, cópia, inspeção e exportação do arquivo local; o repositório GitHub continua sendo a fonte canônica de código, contratos, documentação e governança, não o banco operacional em tempo real.
- Evita dependência nativa de terceiros e dependência de instalação de serviço externo.

### 2.3 Versão e risco explícito

A documentação oficial Node.js 22.21.0 classifica `node:sqlite` como Stability 1.1 — Active development. A API existe desde Node 22.5.0; a implementação da Etapa 3 deverá fixar e testar Node 22.21.x, registrar a limitação e impedir atualização silenciosa da linha de runtime. Essa escolha reduz dependências externas, mas assume risco de evolução da API nativa. Se a API mudar ou a garantia de transação falhar nos testes, interromper a etapa e submeter nova decisão de backend.

Referência: https://nodejs.org/download/release/v22.21.0/docs/api/sqlite.html

### 2.4 Limites operacionais

- O banco SQLite é uma instância local por arquivo; unicidade é garantida dentro desse store, não entre arquivos independentes.
- O arquivo do banco, WAL e SHM são dados operacionais locais; não serão gravados automaticamente no GitHub por commit individual.
- Sincronização de um mesmo arquivo SQLite por ferramentas genéricas de sincronização em nuvem ou Git não é suportada como protocolo transacional.
- Backups devem usar mecanismo consistente de SQLite ou checkpoint/backup controlado, nunca cópia arbitrária de um arquivo aberto.
- O sistema não promete replicação distribuída, multi-região, consenso ou disponibilidade remota.

## 3. Integridade e digest

- A representação canônica será JSON Canonicalization Scheme (JCS), RFC 8785.
- SHA-256 da representação JCS do Record corrente será o digest de estado.
- `Event.beforeDigest` será o digest do estado imediatamente anterior; no evento de criação será `null`.
- `Event.afterDigest` será o digest do Record resultante após aplicar o `changeSet`.
- O digest do estado não é digest do próprio Event.
- A implementação deverá rejeitar valores não I-JSON e aplicar as regras RFC 8785 de ordenação de chaves UTF-16, serialização ECMAScript, Unicode válido e UTF-8.
- O changeSet segue JSON Pointer RFC 6901, preserva a ordem do array e não pode conter caminhos duplicados em um mesmo evento.

Referência: https://www.rfc-editor.org/rfc/rfc8785.html

## 4. Garantias transacionais requeridas

- `BEGIN IMMEDIATE` ou mecanismo equivalente para serializar escritores.
- Registry, Event, estado corrente e chave idempotente são gravados na mesma transação.
- Falha em qualquer operação provoca rollback integral.
- Conflito de versão/digest não usa last-write-wins.
- Eventos aceitos não podem ser atualizados nem removidos por operações normais.
- Chave idempotente repetida com payload idêntico retorna o resultado original; payload diferente produz conflito.
- Replay valida sequência, versão, digest encadeado e aplicação determinística do changeSet.

## 5. Fora do escopo

- Modificar schemas normativos V0.3 ou DEC-011.
- Modificar Lucidity V1.
- Implementar Bridge, Telemetry, APIs, UI ou consumidores.
- Migrar dados V1, ativar escrita dupla, rollout ou desativar V1.
- Criar sincronização entre stores ou replicação distribuída.
- Automatizar decisões humanas/canônicas ou alterar conteúdo epistêmico.

## 6. Gates e critérios de conclusão

A Etapa 3 será concluída somente após:
1. registry e transações reais demonstrados;
2. testes com conexões concorrentes e falhas/rollback;
3. append-only protegido;
4. idempotência e conflito de chave demonstrados;
5. replay integral reproduzir estado e detectar corrupção;
6. checkpoints verificados e não substituírem o log;
7. CI V2 aprovado;
8. documentação e relatório com limitações operacionais publicados.

A aprovação da Etapa 3 não encerra F-01. Etapas 4 e 5 continuam sujeitas a autorização independente.

## 7. Fontes técnicas consultadas

- Node.js v22.21.0 — SQLite API: https://nodejs.org/download/release/v22.21.0/docs/api/sqlite.html
- RFC 8785 — JSON Canonicalization Scheme: https://www.rfc-editor.org/rfc/rfc8785.html
