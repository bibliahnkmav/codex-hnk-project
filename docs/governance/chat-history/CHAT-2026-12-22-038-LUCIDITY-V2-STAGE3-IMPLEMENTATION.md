# CHAT-038 — Autorização e implementação inicial da Etapa 3 Lucidity V2

- **Data:** 2026-12-22
- **Elemento CODEX:** Lucidity V2 — Etapa 3: Registry e Event Store
- **Estado:** PR #101 E PR #102 INTEGRADOS; CI V2 APROVADO; HARDENING FINAL NO PR #103.
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`
- **PR:** https://github.com/bibliahnkmav/codex-hnk-project/pull/101

## 1. Direcionamento recebido

O proprietário respondeu \`AS\` à proposta específica da Etapa 3. A autorização foi formalizada na DEC-2026-12-22-013, com limites explícitos.

## 2. Decisão de armazenamento

Foi selecionado SQLite local por meio de \`node:sqlite\`, sem serviço externo obrigatório. O CI fixa Node.js 22.21.0. A API nativa SQLite é classificada pela documentação oficial como Stability 1.1 — Active development; o risco foi registrado na DEC-013. O banco operacional local não será tratado como arquivo Git sincronizado em tempo real.

## 3. Implementação inicial integrada

O PR #101 foi integrado pelo merge commit 755cd1be4bb31b56df677014afd6286640c48368. O PR contém:
- \`src/v2-store.mjs\`: Registry transacional, Event Store, transações Record+Event, idempotência, verificação de versão/digest, replay e checkpoints;
- \`src/v2-store.test.mjs\`: testes iniciais de JCS, changeSet, criação, idempotência, atualização, conflitos, rollback e append-only;
- export explícito de pacote \`./v2-store\`, sem alterar os exports V1;
- Node 22.21.0 e etapa de teste V2 no workflow;
- documentação de uso e limites no README.

## 4. Garantias implementadas no primeiro incremento

- Registry com chave primária para IDs de Records e Events dentro do mesmo banco.
- \`BEGIN IMMEDIATE\`, commit e rollback abrangendo registro de IDs, evento, estado corrente e chave idempotente.
- Triggers SQLite bloqueiam UPDATE/DELETE na tabela de Events.
- Escrita de atualização exige versão e digest esperados; não usa last-write-wins.
- Repetição de chave idempotente com mesmo payload retorna o resultado já gravado; payload diferente conflita.
- Digest do estado usa SHA-256 da serialização JCS do Record.
- Replay percorre o log completo e compara estado reconstruído com o estado corrente.
- Checkpoint é adicional e verificável; o log não é removido.

## 5. Limitações e trabalho pendente

- PR #101 integrado; CI V2 SUCCESS no run 51048361905.
- Ampliar testes de concorrência entre conexões/processos e busy timeout.
- Exercitar rollback com falhas em diferentes pontos da transação.
- Adicionar testes de adulteração de eventos e checkpoints, incluindo corrupção e lacunas de sequência.
- Verificar integralmente JCS contra vetores RFC 8785 adicionais.
- Avaliar se os checkpoints atendem à estratégia de recuperação proposta.
- Revisar robustez dos caminhos JSON Pointer e semântica de eventos por tipo.
- Publicar relatório final somente após resultados observados.

## 6. Salvaguardas

Schemas normativos V0.3 e DEC-011 permanecem inalterados. Lucidity V1 e seus testes permanecem separados. Não foram iniciadas Etapas 4 ou 5, Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla ou rollout. F-01 continua aberto.

## 7. Resultado do CI do PR #101\n\nRun 51048361905: 21 testes de schema aprovados; 24 testes de núcleo aprovados; 7 testes do store aprovados; TypeScript aprovado. A suíte legada V1 permaneceu informativa e registrou 5 aprovações e 2 falhas conhecidas (HNK_APPROVED sem canonDecision), sem bloquear o gate V2. O run terminou SUCCESS.\n\nO PR #102 foi integrado (merge commit e085118d). Corrigiu a lacuna de declaração TypeScript do subpath e ampliou os testes de concorrência/lock, rollback após inserção de Event e detecção de corrupção.\n\nO PR #103 contém hardening adicional: encapsulamento privado da conexão, testes com conexões independentes, proteção contra `INSERT OR REPLACE`, JSON Pointer seguro para `__proto__`, idempotência vinculada a versão/digest esperado e validação de busy timeout. O CI run 51049236218 aprovou 21 testes de schema, 24 de núcleo, 12 do store e TypeScript. A suíte V1 informativa permanece 5/7.\n\n**Conclusão:** primeiro incremento integrado e validado pelo CI V2; Etapa 3 continua EM ANDAMENTO até revisão/merge do hardening e fechamento dos critérios restantes.
