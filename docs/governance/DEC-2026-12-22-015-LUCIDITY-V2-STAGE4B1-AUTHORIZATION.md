# DEC-2026-12-22-015 — Autorização da Etapa 4B.1 Lucidity V2

- **Data:** 2026-12-22
- **Autoridade:** Proprietário do HNK
- **Estado:** APROVADA — IMPLEMENTAÇÃO AUTORIZADA NO ESCOPO DELIMITADO
- **Base normativa:** DEC-2026-12-22-011 (Record/Event V0.3)
- **Base de integração:** DEC-2026-12-22-014 e proposta Stage 4B V0.1
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Decisão

O proprietário respondeu **AS** à proposta de autorização exclusiva da Etapa 4B.1. Fica autorizada a implementação de:

1. Read API de domínio sem escrita;
2. JSON Schema de projeção pública, separado dos schemas normativos Record/Event V0.3;
3. manifesto explícito de publicação por `recordId`, com allowlist de campos por registro;
4. exportador offline, determinístico, somente leitura e fail-closed;
5. fixtures, testes automatizados, documentação e CI isolado;
6. relatório de implementação, limites e evidências de execução.

## 2. Invariantes obrigatórios

- SQLite permanece fonte operacional; exportação lê apenas backup consistente ou cópia fechada, aberta em modo somente leitura.
- O exportador não modifica o banco, não grava eventos e não promove registros.
- Somente IDs presentes no manifesto podem aparecer na projeção.
- Somente campos explicitamente permitidos para cada ID podem ser emitidos.
- Ausência de entrada, revogação, digest divergente, origem não verificável, schema inválido, histórico inconsistente ou campo não permitido bloqueiam a exportação.
- Autoridade canônica, revisão e permissão de publicação são dimensões independentes.
- A projeção pública é artefato derivado; não substitui Store, Record ou Event.
- A saída e sua integridade são determinísticas para os mesmos bytes de backup, manifesto, commit de origem e parâmetros.
- A publicação não pode inferir consentimento, direitos ou ausência de dados pessoais; a decisão humana registrada no manifesto responde pela liberação do escopo e campos selecionados.

## 3. Manifesto e retirada

Cada entrada de publicação deve conter o ID exato do Record, digest esperado do Record, campos permitidos, referência decisória, responsável humano, data, escopo e justificativa. IDs repetidos, campos duplicados/desconhecidos, decisões incompletas ou referências de revogação inconsistentes são inválidos.

A retirada é explícita e preserva trilha: a entrada ativa deve ser removida e a decisão correspondente registrada em `revocations`. O exportador nunca publica um registro revogado, mesmo que também exista entrada ativa conflitante.

O manifesto é um ato documental humano versionado no Git. Esta implementação não cria assinatura criptográfica nem substitui a autoridade decisória definida pela governança HNK.

## 4. Limites da autorização

**Não autorizados nesta decisão:**

- UI, apps ou integração de consumidores;
- endpoints HTTP, servidores ou infraestrutura externa;
- escrita, alteração ou extensão do SQLite Store;
- alteração dos schemas Record/Event V0.3 ou do runtime V2 existente;
- migração V1, dual-write, rollout ou desativação V1;
- publicação automática ou em massa;
- integração com outros repositórios;
- Etapa 4B.2 e Etapa 5.

Qualquer ampliação exige decisão específica do proprietário.

## 5. Critérios de conclusão

- testes positivos e negativos para manifesto, allowlist, revogação, digest, origem, replay e integridade;
- prova de que exportação usa SQLite read-only e não modifica o backup;
- API pública sem operações de escrita e sem dependência do Store;
- saída estável/determinística e validável pelo schema de projeção;
- CI do incremento aprovado;
- documentação operacional e relatório publicados;
- nenhum arquivo de UI ou consumidor alterado.

**F-01 permanece aberto** até que a conformidade sistêmica entre contrato, runtime e consumidores seja demonstrada em etapas próprias.
