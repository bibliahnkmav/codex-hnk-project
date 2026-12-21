# CODEX-HNK — Snapshot atual da auditoria de fronteira

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Branch:** `main`
- **HEAD observado:** `d49ad1062eab0ac777fe85b84487b90141eff1e3`
- **Árvore Git:** `d49ad1062eab0ac777fe85b84487b90141eff1e3`
- **Status:** AUDITORIA DE CAMINHOS ATUALIZADA; CLASSIFICAÇÃO DE CONTEÚDO E REMEDIAÇÃO FINAL PENDENTES
- **Escopo:** somente repositório CODEX-HNK. Nenhuma operação no repositório independente HNK-MAV ou HNK-KODE.

## 1. Snapshot verificável

Consulta recursiva da árvore Git em `main`, sem truncamento:

| Métrica | Resultado |
|---|---:|
| Entradas totais | 3.277 |
| Arquivos (blobs) | 2.749 |
| Diretórios (trees) | 528 |
| Caminhos com termos amplos de busca (MAV, Bíblia, Bible, biblical, Peshitta, Esdras, Salmo etc.) | 64 |
| Arquivos em `docs/sources/biblia-hnk-mav/` | 53 |
| Arquivos em `docs/domains/espiritismo/` | 69 |
| Arquivos em `docs/governance/chat-history/` | 3 |

A contagem de 64 caminhos é uma triagem por nome e não representa 64 ocorrências indevidas. A expressão também encontra materiais legítimos do CODEX, como o domínio Espírita/Kardecista, documentos de pesquisa MAV (Ministério Amor e Verdade), referências a HNK-KODE e registros da decisão de integração modular.

## 2. Fronteira normativa aplicável

A decisão vigente é `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`:

- Bíblia HNK-MAV continua independente e seu repositório é somente leitura para o CODEX.
- O CODEX pode referenciar e incorporar seletivamente materiais pertinentes, em módulos próprios, sem espelhamento integral automático.
- Cada incorporação exige proveniência (repositório, caminho, commit SHA, blob SHA), status editorial, aprovação, direitos e histórico.
- A incorporação não transfere autoridade editorial nem promove automaticamente material a cânone CODEX.
- HNK-KODE permanece projeto conectado e independente.

Portanto, a presença de uma referência externa não constitui, por si só, violação de escopo. O critério é a função do artefato, sua autoridade, seu uso e a existência de proveniência/direitos.

## 3. Classificação atual dos principais grupos

### A. Registros de pesquisa da Bíblia HNK-MAV no CODEX

O diretório `docs/sources/biblia-hnk-mav/` contém 53 arquivos: dois inventários/catálogos e 51 relatórios de revisão, pesquisa textual, governança e acesso a fontes produzidos no contexto da investigação da Bíblia HNK-MAV.

Esses relatórios não são textos-fonte da Bíblia nem estudos editoriais aprovados pela autoridade HNK-MAV. São registros produzidos no CODEX sobre uma investigação de projeto externo. A decisão modular permite manter proveniência e utilizar materiais pertinentes, mas não transforma a pesquisa editorial da Bíblia em responsabilidade contínua do CODEX.

**Disposição recomendada:** congelar o diretório como registro histórico de auditoria; não abrir novas rodadas nem acrescentar relatórios de pesquisa bíblica ao CODEX. Quando um módulo CODEX precisar de uma fonte externa, registrar apenas a referência e a proveniência necessárias àquele módulo. A eventual remoção/arquivamento físico dos 51 relatórios deve preservar o histórico Git e depende de plano de remediação específico.

### B. Quatro arquivos MAV ambíguos já classificados

A classificação registrada em `MAV_AMBIGUOUS_FILES_CLASSIFICATION_2026-12-21.md` identificou:

- `canon/references/mav/README.md`;
- `canon/references/mav/ecclesiology-ministry-research-matrix-v1.md`;
- `docs/architecture/HNK_MAV_BEREAN_GIFTS_PROTOCOL_V1.md`;
- `docs/architecture/HNK_MAV_PROVENANCE_EXTENSION_V1.md`.

O contexto documental indica pesquisa do Ministério Amor e Verdade e propostas de governança epistemológica/arquitetura do CODEX, não cópias do projeto editorial da Bíblia HNK-MAV. **Preservar**, mantendo status de pesquisa/proposta e sem promoção automática a cânone ou implementação.

### C. Documentos de fronteira e integração

Os seguintes registros são necessários à governança do próprio CODEX e devem permanecer:

- `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`;
- `CODEX_MODULAR_BIBLE_BOUNDARY_REVALIDATION_2026-12-21.md`;
- `CODEX_BIBLE_HNK_MAV_REMEDIATION_REASSESSMENT_2026-12-21.md`;
- `MAV_AMBIGUOUS_FILES_CLASSIFICATION_2026-12-21.md`;
- registros de conversa que documentam a decisão, sem substituir a decisão formal.

Esses documentos registram limites, proveniência e decisões. Não autorizam novas tarefas editoriais no projeto independente.

### D. Domínio Espírita/Kardecista

Os 69 arquivos em `docs/domains/espiritismo/` pertencem a um domínio de pesquisa mantido no CODEX, com charter, política de fontes, mapa doutrinário, bibliografia, registros e estudos. Não devem ser classificados como conteúdo HNK-MAV apenas por tratarem de espiritualidade ou religião. Permanecem sujeitos à governança e às aprovações próprias do CODEX.

### E. HNK-KODE

Referências e documentos de interface com HNK-KODE podem permanecer quando forem contratos ou registros necessários à integração entre projetos. Não se deve copiar, administrar ou alterar o repositório HNK-KODE a partir desta tarefa.

## 4. Cobertura e limites

- A árvore Git recursiva foi obtida integralmente e não veio truncada.
- Foram calculadas as contagens e classificados os caminhos pelos nomes.
- Foram consultados os documentos normativos e relatórios de fronteira listados acima.
- Seis consultas de pesquisa de código no conector GitHub não retornaram resultados. Esse resultado não prova ausência de referências: a busca pode não estar indexada ou pode não expor resultados.
- **Não foi feita leitura integral dos 2.749 blobs.** Não declarar varredura integral de conteúdo concluída.
- O snapshot anterior em `CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md` está desatualizado em relação ao HEAD atual e não deve ser citado como contagem atual.

## 5. Plano objetivo para concluir a Tarefa 01

1. Manter a decisão modular como regra vigente e atualizar referências documentais antigas que ainda expressem exclusão total.
2. Congelar `docs/sources/biblia-hnk-mav/` como histórico, sem novas pesquisas editoriais nesse diretório.
3. Preservar os quatro arquivos MAV ambíguos e os documentos de fronteira, conforme classificação já registrada.
4. Fazer triagem direcionada dos arquivos restantes com ocorrências de nomes/termos externos, distinguindo contrato, referência, histórico, conteúdo copiado e dependência operacional.
5. Conferir direitos antes de qualquer cópia ou redistribuição de conteúdo externo.
6. Só executar exclusões, movimentações ou alterações de produto/schema após apresentar os caminhos exatos e obter aprovação específica.
7. Atualizar o roteiro e o índice de auditoria com o resultado final; não iniciar a Tarefa 02 antes do encerramento formal da Tarefa 01.

## 6. Integridade dos repositórios

Nenhum arquivo foi criado, alterado ou excluído no repositório `bibliahnkmav/biblia-hnk-mav`. Nenhuma operação foi executada no repositório HNK-KODE.

**Conclusão:** a fotografia atual da árvore está atualizada e a classificação inicial dos principais grupos está estabelecida. A Tarefa 01 continua aberta porque falta a triagem direcionada do conteúdo residual e a decisão específica sobre o destino dos relatórios históricos; não há justificativa para repetir a pesquisa bíblica que originou esses relatórios.
