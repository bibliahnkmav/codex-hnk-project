# Vigésima oitava rodada — Guia Mestre, Guia Operacional GPT e pacote consolidado

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos:** Guia Mestre GPT e Histórico HNK-MAV; Guia Operacional GPT; README do Pacote Fontes GPT; Pacote Completo para Fontes GPT; especificação operacional v0.1.2 e DEC-2026-12-20-006.
- **Limite:** auditoria de consistência entre documentos; não executa upload nas Fontes GPT e não altera a fonte.

## 1. Especificação v0.1.2 e decisão DEC-006

A especificação standalone `SPEC-ESTUDOS-HNK-001` está em v0.1.2 e APROVADA. DEC-2026-12-20-006 confirma a cadeia:
- TE aprovado → fundamenta TD;
- TD aprovado → fundamenta FE oficial;
- FE oficial mantém vínculo explícito com TE;
- FE-NA é modalidade contextual opcional, deriva do TE e pode dialogar com TD.

A decisão não aprova automaticamente todos os arquivos do pacote GPT, não inicia estudos e não concede direitos de reprodução/distribuição externa.

## 2. Guia Mestre GPT — versão e cadeia de dependência

O cabeçalho do Guia Mestre declara versão 1.0.2, mas o histórico no fim do arquivo registra atualização de versão 1.0.3 em 20/12/2026, com inclusão da DEC-2026-12-20-005. **Inconsistência de versão:** o cabeçalho não foi atualizado para refletir a última revisão registrada.

Há também inconsistência interna da cadeia:
- seção 8.4 afirma “TE → fundamenta → TD e FE”;
- seção 10 descreve FE derivado do TE;
- adendo final da DEC-005 afirma corretamente que FE oficial deriva diretamente do TD aprovado e mantém vínculo com TE.

A redação anterior deve ser corrigida para que a cadeia normativa seja sempre TE → TD → FE oficial, sem apagar a linhagem teológica TE.

## 3. Guia Operacional GPT — versão 0.1.1 desatualizada

O Guia Operacional está em versão 0.1.1, status EM_REVISAO. A seção 4 descreve FE como derivado de TE e a seção 6 repete que TD e FE são produzidos a partir do TE aprovado. A seção 10, adicionada após DEC-005, diz que FE oficial deriva diretamente do TD aprovado e aponta para TE.

Isso cria contradição dentro do mesmo arquivo. O documento também não registra explicitamente que a especificação v0.1.2 foi aprovada por DEC-006, embora a hierarquia mencione “especificação operacional aprovada”.

**Correção necessária:** atualizar versão do Guia Operacional e substituir a dependência antiga por:
- TE aprovado como fundamento exegético;
- TD derivado do TE;
- FE oficial derivado diretamente do TD aprovado, com vínculo explícito ao TE;
- FE-NA derivado do TE aprovado, podendo dialogar com TD.

## 4. Pacote Completo para Fontes GPT — snapshot 0.1.1

O arquivo consolidado `PACOTE_COMPLETO_ESTUDOS_HNK_MAV_PARA_FONTES_GPT.md` declara versão 0.1.1, status EM_REVISAO e incorpora:
- Guia Operacional 0.1.1;
- especificação embutida v0.1.1, status EM_REVISAO;
- modelos e templates de trabalho;
- aditivo da DEC-005 que corrige FE oficial para derivar do TD e reconhece FE-NA.

Portanto, o pacote possui conteúdo interno contraditório: a especificação embutida v0.1.1 ainda descreve FE derivado de TE, enquanto o aditivo final diz FE derivado de TD. A especificação standalone v0.1.2 aprovada não foi incorporada ao pacote consolidado.

O pacote inclui referências a FE-NA, mas a versão embutida e seu status permanecem antigos. O arquivo não deve ser carregado como pacote final aprovado até ser regenerado e validado.

## 5. README do Pacote GPT

O README declara pacote 0.1.2, mas status EM_REVISAO. Lista Guia Operacional, especificação v0.1.2, templates TE/TD/FE/FE-NA e checklist. Sua condição EM_REVISAO pode permanecer válida para o conjunto de upload/ativação, mesmo com a especificação isolada aprovada.

A distinção necessária é:
- especificação standalone v0.1.2: APROVADA;
- Guia Mestre: APROVADO, mas cabeçalho de versão inconsistente;
- Guia Operacional: EM_REVISAO e desatualizado;
- pacote consolidado para Fontes GPT: EM_REVISAO, versão 0.1.1 e conteúdo interno desatualizado;
- README do pacote: 0.1.2 EM_REVISAO;
- templates: artefatos-modelo, status TEMPLATE, não aprovam estudos instanciados.

## 6. Recomendações de correção na fonte

1. Atualizar cabeçalho do Guia Mestre para versão 1.0.3, se confirmada a intenção do histórico, e corrigir as seções 8.4/10 para TE → TD → FE oficial.
2. Atualizar Guia Operacional para versão posterior, status próprio e cadeia FE derivada diretamente de TD aprovado.
3. Regenerar Pacote Completo a partir da especificação v0.1.2 e dos templates atuais, preservando FE-NA e as distinções de modalidade.
4. Atualizar o status dos documentos para distinguir especificação APROVADA do pacote GPT ainda EM_REVISAO.
5. Reexecutar checklist e validação de consistência; somente depois considerar upload nas Fontes GPT.
6. Não iniciar estudos automaticamente após sincronização do pacote.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
