# Vigésima sexta rodada — Banco Mestre Central histórico e estado atual

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documento lido:** `00_GOVERNANCA/BANCO_MESTRE_CENTRAL_FONTE_HISTORICA.md`.
- **Limite:** análise do documento de consolidação inicial de 18/12/2026; não é auditoria completa do Banco Mestre original de 300.526 bytes.

## 1. Status e autoridade do documento

O Banco Mestre Central se identifica como versão 0.1.0, “BASE INICIAL EM CONSOLIDAÇÃO”, e declara que não se deve marcar todo o conteúdo como aprovado. Sua função é índice central e porta de entrada do conhecimento, preservando SRCs, proveniência e distinção entre original e derivado.

O documento é um retrato histórico de 18/12/2026. Não deve ser tratado como fotografia do estado atual quando existem decisões, textos aprovados e documentos posteriores. Não atualizar silenciosamente sua narrativa histórica.

## 2. Princípios e hierarquia metodológica

O documento já registra:
- “Não simplificar eliminando; simplificar explicando”;
- preservação de imagens e familiaridade bíblica;
- acessibilidade sem perda de profundidade;
- Bíblia HNK-MAV como fundamento espiritual;
- abordagem terapêutico-espiritual como complemento;
- NA quando pertinente;
- público geral, sem presumir que todos estejam em recuperação.

Esses princípios foram desenvolvidos no PDD 2.0 (ainda EM_REVISAO) e no Documento Mestre 2.0 (EM_REVISAO). A hierarquia estratégica é distinta da arquitetura de três modelos TE/TD/FE, que foi formalizada posteriormente pela DEC-2026-12-19-003 e pela especificação v0.1.2.

## 3. Arquitetura de conteúdo histórica

O Banco Mestre 0.1.0 lista tipos TB, NE, CB, ATE, EA, MP, REF e GUIA, com níveis de publicação. Essa taxonomia é histórica e não deve ser mapeada automaticamente para o schema conceitual posterior, que separa `content_type`, `study_model`, `delivery_context` e `content_variant`.

A passagem e o conteúdo são entidades distintas; o documento propõe IDs estáveis, versões, status, autoria, fontes, aprovação e histórico. A proposta é coerente em princípios com o esquema conceitual posterior, mas a nomenclatura e a cardinalidade precisam ser comparadas antes de qualquer migração.

## 4. Desatualizações identificadas

### 4.1. Salmo 23

O Banco Mestre inicial declara que não localizou arquivo independente com redação integral final aprovada e que o Salmo 23 não poderia ser marcado como aprovado. Essa afirmação descrevia a situação da consolidação inicial de 18/12.

O repositório atual possui arquivo próprio de texto HNK-MAV aprovado do Salmo 23, com histórico e decisão de consolidação posterior. Portanto, a declaração antiga não representa o estado atual. Deve permanecer como registro histórico, não como fonte de status vigente.

### 4.2. PDD e Documento Mestre

O Banco Mestre inicial pede confirmar aprovação formal do PDD de 15/12 e consolidar o Documento Mestre 2.0. Decisões e documentos posteriores formalizaram a aprovação histórica do PDD e a aprovação separada da especificação TE/TD/FE, enquanto PDD 2.0 e Documento Mestre 2.0 permanecem EM_REVISAO. Não confundir aprovação de princípios ou especificação operacional com aprovação das minutas inteiras.

### 4.3. Salmo 91

O documento descreve o estudo do Salmo 91 como histórico e pendente de revisão para público geral. A situação atual confirma que o texto bíblico está aprovado, mas os estudos oficiais TE/TD/FE/FE-NA permanecem NÃO_INICIADOS. O manuscrito histórico não deve ser promovido automaticamente a FE.

## 5. Integração modular no CODEX

O Banco Mestre Central é uma fonte de metadados, estrutura, hierarquia e histórico, elegível para referência modular. O CODEX deve:
- preservar a data e o status inicial do documento;
- manter proveniência para SRCs e decisões posteriores;
- não importar sua taxonomia de conteúdo diretamente para o schema atual;
- não usar status antigos de Salmos 23/91 como estado vigente;
- não copiar o Banco Mestre original completo, que contém SRC-006 restrito;
- preferir referências, hashes, estados e análise original.

A integração modular não autoriza espelhamento integral nem publicação do Banco Mestre de backup.

## 6. Conclusão

O Banco Mestre Central é útil como documento de arquitetura e proveniência da fase inicial, mas não é a fonte atual de estado editorial para cada passagem. Sua informação sobre Salmo 23 está superada pelo texto aprovado posterior; a nomenclatura de tipos é histórica e requer mapeamento, não adoção automática. O documento não aprova conteúdos por si só.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
