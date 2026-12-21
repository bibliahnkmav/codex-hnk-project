# Reavaliação da remediação anterior — integração Bíblia HNK-MAV

- **Data:** 2026-12-21
- **Base da decisão:** `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`
- **Escopo:** arquivos do CODEX alterados na remediação que aplicou a antiga exclusão total.
- **Status:** revisão documental inicial; nenhuma alteração de schema/runtime autorizada nesta etapa.

## 1. Princípio corretivo

A exclusão total de consulta, referência e incorporação da Bíblia HNK-MAV está supersedida. O repositório-fonte permanece independente e somente leitura. O CODEX pode registrar e utilizar materiais externos HNK-MAV por integração modular, desde que preserve proveniência, autoridade editorial, status, direitos e limites de uso.

Não se deve confundir:
- **referenciar** um documento-fonte com **copiar** seu conteúdo;
- **catalogar** uma fonte com **aprovar** seu conteúdo;
- **admitir** uma prática no catálogo com **executá-la** no runtime;
- **autoridade de integração do CODEX** com **autoridade editorial da Bíblia HNK-MAV**.

## 2. Disposição dos arquivos examinados

| Arquivo/área | Estado atual observado | Disposição recomendada |
|---|---|---|
| `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md` | Mantém espiritualidade cristã como área, sem citar o projeto-fonte | **Preservar**, acrescentando que o conteúdo bíblico HNK-MAV pode ser fonte externa modular, sem fundir domínios ou presumir execução |
| `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md` | Mantém escolha “Espiritualidade cristã”; removeu trilha específica de estudo bíblico HNK-MAV | **Preservar a jornada genérica**; avaliar uma opção separada de “Estudo bíblico HNK-MAV” somente quando houver catálogo, direitos e conteúdo aprovado para esse uso |
| `apps/web/app/practice/page.tsx` | Portal não apresenta domínio BIBLICAL_CHRISTIAN | **Não alterar nesta revisão**; decisão de produto e domínio depende da especificação final da tarefa 08 |
| `packages/practice-catalog/src/types.ts` | Schema 3.0.0; domínio não possui BIBLICAL_CHRISTIAN nem metadados específicos TE/TD/FE | **Não reverter automaticamente**. O modelo já suporta referências imutáveis e direitos; avaliar schema 4.0.0 com domínio de estudo bíblico e relação explícita TE → TD → FE na tarefa 04/08 |
| `packages/practice-catalog/src/validation.ts` | Valida domínios atuais e fonte/direitos, mas sem regras específicas de estudo bíblico | **Preservar gates genéricos**; adicionar validações específicas somente após contrato aprovado e testes |
| `packages/practice-catalog/src/admission.ts` | Admissão fail-closed por proveniência, direitos, aprovação, runtime e renderer | **Preservar**; não relaxar gates. Acrescentar regras de aprovação HNK-MAV apenas quando definidas |
| `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md` | Contém proibição total de referência/uso da Bíblia HNK-MAV | **Corrigir imediatamente** para permitir fonte externa modular governada, mantendo autoridade editorial e direitos |
| `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md` | Contém exclusão total de fontes, textos, estudos e aprovações HNK-MAV | **Corrigir imediatamente** para permitir referências e uso condicionado, sem promover fonte automaticamente |
| `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md` | Contém exclusão total de qualquer referência ou integração no runtime | **Corrigir imediatamente**: o runtime é neutro quanto à origem, mas só executa conteúdo admitido pelo catálogo e todos os gates |
| `docs/implementation/HNK_PRACTICE_IMPLEMENTATION_PREFLIGHT_AND_PORTAL_SHELL_V0.md` | Declara que o conteúdo HNK-MAV não pode ser importado/auditado/usado | **Corrigir imediatamente**: o shell atual não seleciona conteúdo externo; fontes HNK-MAV futuras são elegíveis sob governança |
| `docs/implementation/HNK_PRACTICE_FIRST_IMPLEMENTATION_SLICE_PLAN_V0.md` | Requer fonte governada pelo CODEX e fixture neutra caso contrário | **Manter a segurança**, esclarecer que uma fonte externa referenciada pelo CODEX não perde sua identidade ou autoridade editorial |
| `docs/implementation/HNK_PRACTICE_RUNTIME_TECHNICAL_AUDIT_V0.md` | Declara que conteúdo editorial externo não integra o escopo do audit | **Preservar** como delimitação daquele audit técnico; não constitui proibição geral de integração |
| `docs/architecture/HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md` e matriz de capacidades | Sem proibição direta localizada na busca dirigida | **Preservar**, reabrir somente se nova decisão de produto/schema exigir |
| `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` | Reconhece CODEX como registro/integrador do HNK | **Preservar**; coerente com integração modular |
| `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` | Reconhece explicitamente a autoridade editorial da Bíblia HNK-MAV sobre seu texto-fonte | **Preservar**; coerente com a independência do projeto-fonte |

## 3. Decisões técnicas recomendadas

1. Não restaurar código antigo de forma indiscriminada.
2. Manter os controles genéricos de fonte imutável, direitos, aprovação, renderer e segurança.
3. Tratar a Bíblia HNK-MAV como fonte externa de domínio identificado, não como conteúdo autoral genérico do CODEX.
4. Avaliar um domínio específico de estudo bíblico no catálogo e a relação TE/TD/FE em uma alteração versionada do schema, com migração e testes.
5. O modelo TE/TD/FE da fonte exige que TE fundamente TD e FE; isso não deve ser reduzido a três formatos intercambiáveis.
6. O Portal não deve anunciar conteúdo executável até que fonte, status editorial, permissão de uso, aprovação, runtime e renderer sejam verificados.
7. Não incluir automaticamente todos os 135 arquivos no Portal. Auditorias, fontes históricas, transcrições e minutas são recursos de proveniência, não práticas para execução.

## 4. Direitos e autorização

A decisão do proprietário autoriza integração modular no CODEX, mas a fonte consultada não declara licença pública e DEC-2026-12-20-006 contém ressalva de direitos de reprodução/distribuição. Portanto:
- metadados, referências, hashes e apontamentos de proveniência podem ser registrados sem reproduzir o conteúdo;
- textos e estudos autorais HNK-MAV só devem ser copiados quando a autorização de reprodução estiver documentada de modo compatível com a decisão-fonte;
- traduções, edições, citações e anexos de terceiros exigem licença/autorizações próprias;
- o CODEX não altera nem substitui a versão no repositório original.

## 5. Resultado

A remediação anterior não deve ser revertida em bloco. Quatro documentos com proibição absoluta precisam de correção normativa; os contratos genéricos de proveniência e admissão devem ser preservados; produto, Portal e schema ficam para decisão versionada após fechamento de governança e direitos. A tarefa 01 permanece aberta até a validação integral da árvore do CODEX e a aprovação do mapa de incorporação.
