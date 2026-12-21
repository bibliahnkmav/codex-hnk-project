# Segunda rodada de leitura substantiva — governança e produção de estudos HNK-MAV

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consultada somente para leitura.
- **Referência de HEAD observada no inventário desta sessão:** `caa686a29247df96aa75c6d23ce148cb0e64698d`.
- **Documentos lidos diretamente:** Guia Mestre GPT e Histórico v1.0.2; Banco Mestre Central — Fonte Histórica v0.1.0; Plano Mestre v0.1.0; Protocolo de Produção v1.0.1; Checklist de Produção/Revisão/Aprovação; Revisão Consolidada do Pacote Operacional TE/TD/FE.
- **Relatório complementar:** amplia a primeira rodada registrada em `SUBSTANTIVE_SOURCE_REVIEW_2026-12-21.md`.

## 1. Hierarquia documental confirmada pelo Guia Mestre

O Guia Mestre GPT e Histórico HNK-MAV v1.0.2 declara-se APROVADO como documento de orientação e continuidade, mas diz expressamente que não substitui textos canônicos, fontes originais, documentos normativos controlados ou registros individuais de aprovação.

Para adaptação do texto bíblico, o guia organiza a autoridade nesta ordem: fontes bíblicas efetivamente consultadas; PDD vigente e decisões editoriais aprovadas; texto HNK-MAV canônico e sua aprovação; histórico de discussões como evidência de processo, não como substituto do cânone.

Para estudos, a cadeia de fundamento parte do texto bíblico aprovado e dos testemunhos/fontes pertinentes; o TE funciona como matriz exegética e teológica; TD e FE derivam do TE conforme as regras específicas. Fontes científicas, clínicas e literatura de NA só sustentam contribuições específicas para as quais tenham sido consultadas.

O Guia também reforça:
- PDD 2.0, Documento Mestre de Estudos 2.0 e Manual de Publicação 1.0 são minutas/em revisão, não normas aprovadas;
- o Plano Mestre é orientação estratégica, não aprovação automática de documentos ou conteúdos;
- GitHub é fonte oficial do projeto bíblico; sistemas futuros são camadas de apresentação;
- merge técnico não é aprovação teológica/editorial;
- SRC-006 e o Banco Mestre integral que o incorpora permanecem restritos até revisão de privacidade, terceiros e direitos.

## 2. Banco Mestre Central: natureza histórica e conflitos de temporalidade

`BANCO_MESTRE_CENTRAL_FONTE_HISTORICA.md` declara-se “BASE INICIAL EM CONSOLIDAÇÃO” e adverte que todo o conteúdo não deve ser declarado aprovado. É um índice histórico inicial, não uma autoridade atual autônoma.

O documento preserva a distinção entre texto, notas, comentários, aplicação, estudo ampliado, manuscrito, referência e material de governança. Também estabelece que conteúdo derivado deve manter vínculo com SRC-ID e que fontes originais não devem ser sobrescritas.

**Conflito temporal importante:** a seção 13 do Banco Mestre Central antigo dizia que não havia sido localizado arquivo independente com a redação integral final do Salmo 23. Isso está superado pelos registros posteriores: o arquivo `01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/TEXTO_HNK_MAV_APROVADO.md` existe e a nota de consolidação o identifica como texto aprovado. O registro histórico antigo deve ser preservado como fotografia de estado, não usado para negar o estado atual.

O Banco Mestre Central também contém uma descrição inicial do Salmo 91 e pendências antigas de revisão. O estado atual deve ser lido em conjunto com as decisões posteriores, o texto canônico e a nota de status, não isoladamente.

## 3. Plano Mestre: base em consolidação e item obsoleto

O Plano Mestre v0.1.0 declara status “BASE DE GOVERNANÇA EM CONSOLIDAÇÃO”. Seus princípios estratégicos — Bíblia como fundamento, abordagem terapêutica complementar, NA como contribuição específica, três modelos de estudo e governança por aprovação — são coerentes com as decisões posteriores.

Entretanto, a seção 11 ainda afirma que existe uma “primeira minuta do TE do Salmo 23, atualmente em EM_REVISAO”. Essa informação conflita com a retificação metodológica registrada em 20/12, com o quadro de status e com DEC-2026-12-20-006: o material exploratório do Salmo 23 foi reclassificado como não oficial e TE/TD/FE permanecem NÃO_INICIADOS.

**Classificação:** o Plano Mestre contém um trecho desatualizado. Não deve ser usado como evidência de início do TE do Salmo 23. A correção pertence ao repositório-fonte e não será feita pelo CODEX. Registrar a divergência e consultar a versão vigente do status/decisão.

## 4. Protocolo de Produção e checklist: gates efetivos

O Protocolo de Produção v1.0.1 identifica-se como APROVADO_PELO_RESPONSÁVEL e PUBLICADO TECNICAMENTE. Ele operacionaliza:
- confirmação do texto canônico e decisões específicas antes de começar;
- plano de pesquisa e registro completo das fontes realmente consultadas;
- produção e auditoria do TE primeiro;
- bloqueio de TD até aprovação formal do TE;
- bloqueio de FE oficial até aprovação formal do TE e do TD;
- revisão cruzada TE × TD × FE;
- aprovação individual de cada unidade;
- publicação apenas de conteúdo APROVADO, preservando versões e proveniência;
- feedback posterior gera proposta de revisão, não alteração automática.

O checklist torna explícita a necessidade de confirmar que o estudo está realmente NÃO_INICIADO, criar registro próprio com content_id/versão/status, consultar ressalvas específicas da passagem e não carregar/reproduzir SRC-006. Exige fontes identificadas por edição, ano, idioma, localização, data de consulta, contribuição e direitos. AMP, Peshitta, *Quem se Importa Comigo?* e Vida do Pai só devem constar como consultados quando efetivamente examinados; não substituem fontes exegéticas.

O FE-NA tem checklist separado: literatura oficial de NA, relação não forçada entre passagem e Passos, distinção entre linguagem bíblica/NA/aplicação, não falar em nome de NA, não estigmatizar nem substituir tratamento.

## 5. Revisão consolidada e estado de aprovação

A revisão consolidada REV-PACOTE-ESTUDOS-HNK-001 declara aprovação explícita do responsável (AS) e identifica a especificação SPEC-ESTUDOS-HNK-001 v0.1.2 como APROVADA. Ela confirma:
- FE-NA é modalidade contextual, não quarto modelo-base;
- `study_model` de FE-NA permanece `FOCADO_ESPIRITUALIDADE`, com `delivery_context: NA_RECOVERY` e `content_variant: FE-NA`;
- TEMPLATE identifica o modelo, não estudo instanciado;
- a identidade/versionamento de textos canônicos legados exige migração rastreável;
- os estados de Salmo 23 e Salmo 91 permanecem texto APROVADO e estudos TE/TD/FE/FE-NA NÃO_INICIADOS;
- aprovação da especificação não inicia estudos nem concede direitos externos.

## 6. Matriz de precedência e conflitos documentais encontrados

| Documento/afirmação | Estado declarado | Resultado da leitura | Tratamento |
|---|---|---|---|
| Guia Mestre GPT v1.0.2 | APROVADO como orientação | Confirma hierarquia e status; não substitui normas | Referência central de orientação, subordinada a decisões e arquivos específicos |
| Banco Mestre Central v0.1.0 | Base inicial em consolidação | Registro histórico; seção do Salmo 23 está temporalmente superada | Preservar como histórico, não usar como estado atual |
| Plano Mestre v0.1.0 | Base em consolidação | Seção 11 contém afirmação obsoleta sobre TE do Salmo 23 em revisão | Registrar conflito; não promover o TE |
| Protocolo de Produção v1.0.1 | Aprovado/publicado tecnicamente | Gates e cadeia de produção coerentes com DEC-006 | Referência operacional aprovada, mantendo autoridade da decisão |
| Checklist | Operacional | Reforça gates, proveniência, direitos e segurança | Referência de QA editorial |
| Revisão consolidada REV-PACOTE-ESTUDOS-HNK-001 | APROVADO_PELO_RESPONSÁVEL | Documenta a aprovação da especificação v0.1.2 | Evidência de aprovação do pacote operacional, não de estudos individuais |

## 7. Recomendações para integração modular no CODEX

1. Manter uma **fonte de autoridade por camada**: decisões da Bíblia HNK-MAV governam o módulo HNK-MAV; a Constituição e os contratos do CODEX governam o sistema geral.
2. Modelar dependências TE → TD → FE oficial e a modalidade contextual FE-NA apenas dentro do módulo HNK-MAV, sem impor essa arquitetura a domínios não bíblicos.
3. Importar metadados de status e proveniência como referência; mapear para os contratos CODEX sem assumir equivalência automática entre estados.
4. Adicionar alerta de conflito temporal: o Plano Mestre e o Banco Mestre Central são snapshots históricos e contêm informações superadas por decisões/arquivos posteriores.
5. Manter SRC-006 em lista de exclusão/controle, sem copiar conteúdo para o CODEX.
6. Não começar a produção de estudos a partir do material histórico do Salmo 23 ou do estudo antigo do Salmo 91. Isso exigiria novo registro e fluxo formal sob autoridade da Bíblia HNK-MAV.

## 8. Pendências

- Leitura substantiva de auditorias/históricos dos Salmos 23 e 91 para validar a cadeia de proveniência e identificar divergências ainda não resolvidas.
- Leitura dos arquivos de pesquisa linguística hebraica, aramaica e grega, com auditoria de fontes e referências.
- Leitura das transcrições originais/reconciliadas e minutas, mantendo status histórico e direitos.
- Atualização incremental do inventário com o HEAD fonte observado, sem reescrever as fotografias anteriores.
- Varredura integral do CODEX e revisão das mudanças antigas de escopo.
- Nenhuma alteração no repositório-fonte deve ser feita pelo CODEX.

**Conclusão:** esta segunda rodada reforça a viabilidade de uma integração modular governada, mas também identifica dois documentos-fonte antigos com conteúdo temporalmente superado. A Tarefa 1 continua EM ANDAMENTO.
