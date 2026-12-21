# Registro consolidado de correções documentais recomendadas — fonte Bíblia HNK-MAV

- **Data:** 2026-12-21
- **Natureza:** recomendações de auditoria para o fluxo editorial da fonte.
- **Autoridade:** este registro não altera, aprova nem substitui documentos da Bíblia HNK-MAV.
- **Regra de segurança:** nenhuma escrita foi feita no repositório `bibliahnkmav/biblia-hnk-mav`; as correções abaixo dependem do fluxo editorial e da autorização do responsável.

## 1. Prioridade alta — cadeia TE → TD → FE e status da especificação

| Arquivo-fonte | Achado | Correção recomendada |
|---|---|---|
| `00_GOVERNANCA/STATUS_DOS_DOCUMENTOS.md` | Ainda apresenta especificação v0.1.1 como EM_REVISAO, embora DEC-2026-12-20-006 aprove v0.1.2. | Atualizar especificação para v0.1.2 APROVADA; manter pacote GPT como item separado, EM_REVISAO; manter estudos por passagem NÃO_INICIADOS. |
| `00_GOVERNANCA/GUIA_MESTRE_GPT_E_HISTORICO_HNK_MAV.md` | Cabeçalho v1.0.2, histórico registra v1.0.3. Seções 8.4/10 ainda dizem TE → fundamenta TD e FE ou FE deriva do TE, enquanto adendo DEC-005 define FE oficial derivado diretamente de TD. | Harmonizar versão do cabeçalho com histórico e atualizar todas as descrições para TE → TD → FE oficial; FE-NA deriva de TE e pode dialogar com TD. |
| `00_GOVERNANCA/PACOTE_GPT/GUIA_OPERACIONAL_GPT_ESTUDOS_HNK_MAV.md` | v0.1.1; seções 4/6 mantêm FE derivado diretamente de TE, contradizendo a especificação v0.1.2 e DEC-006. | Criar versão atualizada, com cadeia correta e status próprio do guia. |
| `00_GOVERNANCA/PACOTE_GPT/PACOTE_COMPLETO_ESTUDOS_HNK_MAV_PARA_FONTES_GPT.md` | Pacote v0.1.1; especificação embutida v0.1.1 EM_REVISAO; aditivo final corrige FE para derivar de TD, gerando contradição interna. | Regenerar pacote a partir da especificação v0.1.2 e templates atuais; validar FE-NA e demais documentos; manter pacote EM_REVISAO até aprovação específica. |
| `00_GOVERNANCA/PACOTE_GPT/README_PACOTE_FONTES_GPT.md` | Pacote 0.1.2 EM_REVISAO, mas aponta para arquivo consolidado 0.1.1. | Atualizar somente após regenerar pacote, com versão e status consistentes; especificação aprovada não equivale a pacote aprovado. |

## 2. Prioridade alta — inconsistências de status em documentos operacionais

| Arquivo-fonte | Achado | Correção recomendada |
|---|---|---|
| `02_ESTUDOS/README.md` | Ainda declara especificação TE/TD/FE “EM_REVISAO até aprovação formal”, embora v0.1.2 esteja APROVADA. | Atualizar para APROVADA v0.1.2 e separar status de estudos específicos. |
| `02_ESTUDOS/TEMPLATE_TE.md` | Front matter `status: TEMPLATE`, mas corpo traz “Status: RASCUNHO”, que pode ser lido como status do próprio template. | Alterar o rótulo para “Ao instanciar: iniciar como RASCUNHO”; preservar `status: TEMPLATE`. |
| `00_GOVERNANCA/PLANO_MESTRE/PLANO_MESTRE_HNK_MAV.md` | Seção 11 mantém Salmo 23 TE em EM_REVISAO e Salmo 91 TE como pendente de desenvolvimento; seção 14 retifica que nenhum TE oficial foi iniciado. | Marcar seção 11 como fotografia histórica superada ou atualizar a pendência em revisão versionada, sem apagar histórico. |

## 3. Prioridade média — índices lexicais e corpora

| Arquivo-fonte | Achado | Correção recomendada |
|---|---|---|
| `docs/pesquisa/A_GRACA_SALVADORA/INDICE_LEXICAL_GREGO_GRACA_SALVADORA.md` | πνεῦμα inclui referências do AT dentro da seção “Corpus grego do Novo Testamento”; há duplicação da família ἀνακαίνωσις/ἀνακαινόω e transliteração corrompida “anak aí nōsis”. | Separar paralelos do AT de ocorrências NT; abrir coluna/corpus LXX e só confirmar após edição grega consultada; consolidar entrada e corrigir transliteração após conferência morfológica. |
| Matrizes contextuais hebraicas OSHB/WLC | Extrações automatizadas e classificações preliminares podem ser confundidas com concordâncias auditadas. | Manter status por ocorrência e explicitar que extração de tokens não substitui forma, morfologia, sintaxe, contexto e crítica textual. |
| Índice aramaico e fichas Esdras 7 | Algumas linhas foram conferidas no CAL, mas verbetes individuais, gramática e testemunhos permanecem pendentes. | Não marcar pesquisa completa; continuar CAL lema a lema, Cook/Rosenthal, BHS/BHQ, LXX/1 Esdras e Peshitta quando pertinente. |

## 4. Dependências e ordem sugerida

1. Confirmar com o responsável as versões pretendidas do Guia Mestre e do pacote GPT.
2. Corrigir a cadeia de dependência FE em todos os guias e documentos consolidados.
3. Atualizar status da especificação, separando-a do pacote de upload e dos estudos individuais.
4. Harmonizar README, Plano Mestre e TEMPLATE_TE.
5. Corrigir os índices lexicais em revisão versionada, preservando estados e histórico.
6. Executar checklist cruzado e gerar novo pacote consolidado.
7. Somente após aprovação explícita do pacote, atualizar Fontes GPT; essa operação não inicia estudos.

## 5. O que não deve ser alterado por esta auditoria

- Não escrever no repositório Bíblia HNK-MAV.
- Não alterar texto canônico dos Salmos 23 e 91.
- Não iniciar TE, TD, FE ou FE-NA.
- Não promover PDD 2.0, Documento Mestre 2.0 ou Manual de Publicação 1.0 a aprovados.
- Não liberar SRC-006 nem o Banco Mestre integral que o contém.
- Não copiar transcrições ou dados de corpora sem direitos/licenças.
- Não reclassificar a pesquisa “A Graça Salvadora” como doutrina ou TE oficial.

## 6. Estado de auditoria

Este registro consolida achados documentais das rodadas 14, 21, 27 e 28, além dos relatórios individuais. Ele é uma lista de remediação recomendada, não uma declaração de que a fonte foi corrigida. A Tarefa 1 do CODEX continua aberta enquanto a varredura integral do conteúdo do repositório CODEX e a revisão final de todos os documentos atingidos pela antiga fronteira não estiverem concluídas.
