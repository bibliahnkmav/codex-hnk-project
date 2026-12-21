# CODEX-HNK — Snapshot atual da auditoria de fronteira

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Branch:** `main`
- **HEAD observado:** `d49ad1062eab0ac777fe85b84487b90141eff1e3`
- **Árvore Git:** `d49ad1062eab0ac777fe85b84487b90141eff1e3`
- **Status:** TAREFA 01 CONCLUÍDA COM ESCOPO E LIMITES DOCUMENTADOS; NÃO EQUIVALE A LEITURA INTEGRAL DOS BLOBS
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

### F. Fechamento da triagem de caminhos

A classificação dos 64 caminhos identificados por termos amplos fecha a triagem nominal desta tarefa: 53 registros históricos em `docs/sources/biblia-hnk-mav/`; quatro arquivos MAV ambíguos classificados; cinco documentos de auditoria/fronteira; uma decisão formal DEC-007; e um registro de conversa. A classificação é funcional e baseada nos caminhos/documentos consultados; não afirma leitura de cada blob do repositório.

## 4. Cobertura e limites

- A árvore Git recursiva foi obtida integralmente e não veio truncada.
- Foram calculadas as contagens e classificados os caminhos pelos nomes.
- Foram consultados os documentos normativos e relatórios de fronteira listados acima.
- Seis consultas de pesquisa de código no conector GitHub não retornaram resultados. Esse resultado não prova ausência de referências: a busca pode não estar indexada ou pode não expor resultados.
- **Não foi feita leitura integral dos 2.749 blobs.** Não declarar varredura integral de conteúdo concluída.
- O snapshot anterior em `CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md` está desatualizado em relação ao HEAD atual e não deve ser citado como contagem atual.

## 5. Resultado da triagem final e encerramento

A triagem nominal dos 64 caminhos foi consolidada: 53 arquivos de histórico de auditoria congelado; quatro arquivos MAV ambíguos preservados como pesquisa/propostas; cinco documentos de auditoria e fronteira preservados; uma decisão formal DEC-007; e um registro de conversa. Os documentos centrais consultados confirmam a DEC-007 como regra vigente, preservam a autoridade editorial externa e distinguem o domínio Espírita/Kardecista do corpus da Bíblia HNK-MAV. A redação histórica de exclusão total identificada no CHAT-001 já recebeu nota explícita de supersessão. Os contratos de catálogo, admissão e runtime consultados já contemplam integração modular condicionada a gates.

Não foram autorizadas nem executadas exclusões/movimentações em massa. Não houve escrita nos repositórios Bíblia HNK-MAV ou HNK-KODE. A decisão sobre remoção física de relatórios históricos fica fora do encerramento e exigirá aprovação específica.

## 6. Limites e lacunas remanescentes

- A árvore consultada contém 2.749 blobs; não houve leitura integral de seu conteúdo.
- A triagem dos 64 caminhos foi por nome e classificação documental direcionada, não uma auditoria semântica de todos os arquivos.
- A busca de código do conector não produziu resultados utilizáveis; portanto, não serve como prova de ausência.
- Referências residuais que não foram identificadas por nome ou nos documentos centrais permanecem uma limitação conhecida, não uma declaração de inexistência.
- A preservação dos 53 arquivos históricos não implica validação de todo o conteúdo neles registrado.

## 7. Integridade dos repositórios

Nenhum arquivo foi criado, alterado ou excluído no repositório `bibliahnkmav/biblia-hnk-mav`. Nenhuma operação foi executada no repositório HNK-KODE.

**Conclusão:** Tarefa 01 encerrada dentro do escopo delimitado: fronteira normativa atualizada, grupos identificados preservados, redação antiga supersedida contextualizada, lacunas explicitadas e roadmap/índice atualizados. O encerramento não declara varredura integral de conteúdo nem autoriza exclusões pendentes.
