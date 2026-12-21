# Vigésima sétima rodada — políticas de status, backup, Plano Mestre e registros de migração

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos lidos:** Política de Status e Versões; Política de Backup e Continuidade; Plano Mestre v0.1.0; Status dos Documentos (20/12); Registro de Migração de Identidade/Versão dos textos canônicos.
- **Limite:** revisão documental; não reexecuta os cotejos binários nem revalida hashes dos textos canônicos.

## 1. Política de Status e Versões

A política define estados editoriais, identidade permanente (`content_id`), versão editorial separada (`version`), status por versão e `legacy_id`. Proíbe inferir aprovação por existência/merge, exige evidência autorizada, preserva versões anteriores e distingue versionamento Git do editorial.

O estado `TEMPLATE` é explicitamente status de artefato-modelo, não status de estudo instanciado. Ao instanciar, a nova unidade recebe content_id/version próprios e estado editorial controlado. Isso confirma que a ambiguidade encontrada no corpo do TEMPLATE_TE (“Status: RASCUNHO”) é apenas uma instrução mal rotulada; o front matter `status: TEMPLATE` deve permanecer.

A política de migração de canônicos exige evidência primária para IDs/versões e mantém pendências em vez de inferir. O registro de Salmos 23/91 segue essa regra.

## 2. Política de Backup e Continuidade

O repositório público não substitui backups independentes. A política exige:
- clones completos em pelo menos dois locais independentes;
- backup periódico do Git completo, com histórico e branches;
- ZIP de Releases importantes como snapshot, não substituto do Git;
- locais/contas separados do GitHub;
- testes de restauração e inventário com commit SHA/integridade;
- ausência de segredos e dados pessoais sensíveis.

A leitura desta política não comprova que esses backups já existam ou que restauração tenha sido testada. É requisito de continuidade, não evidência de execução.

## 3. Plano Mestre v0.1.0 — arquitetura e pendências históricas

O Plano Mestre registra fonte oficial GitHub, público geral, hierarquia Bíblia → contribuição terapêutica → NA quando pertinente e três modelos obrigatórios TE/TD/FE. É uma base de governança em consolidação e não aprova automaticamente documentos ou conteúdos.

**Inconsistência interna de atualização:** a seção 11 ainda afirma que o Salmo 23 possui primeira minuta TE em EM_REVISAO e que o TE do Salmo 91 deve ser desenvolvido; a seção 14, posterior, retifica expressamente que nenhum TE oficial foi iniciado e que o material exploratório do Salmo 23 não é TE oficial. O status vigente atual também registra TE/TD/FE NÃO_INICIADOS para ambos os Salmos. A seção 11 precisa ser marcada como pendência histórica superada ou atualizada em revisão versionada, sem apagar a história.

A taxonomia histórica TB/NE/CB/ATE/EA/MP/GUIA não deve ser automaticamente confundida com os três modelos de estudo atuais.

## 4. Status dos Documentos — desatualização da especificação v0.1.2

O quadro de status, atualizado em 20/12, ainda apresenta a especificação operacional TE/TD/FE como EM_REVISAO até aprovação formal, com versão v0.1.1. Porém:
- DEC-2026-12-20-006 aprovou formalmente a especificação operacional v0.1.2;
- o relatório consolidado da especificação registra essa aprovação;
- a decisão não inicia estudos individuais nem concede direitos de reprodução ao CODEX/Portal.

**Classificação:** status e versão desatualizados. Recomendação: atualizar o quadro para distinguir:
1. especificação operacional v0.1.2 — APROVADA;
2. pacote de fontes GPT — status próprio, que pode permanecer EM_REVISAO/pendente de validação;
3. estudos específicos TE/TD/FE/FE-NA — NÃO_INICIADOS.

A nota final da seção sobre DEC-2026-12-20-005 afirma que “a especificação operacional e o pacote GPT permanecem EM_REVISAO”; essa frase ficou superada pela DEC-2026-12-20-006 quanto à especificação, mas pode continuar válida para o pacote GPT, desde que seja separada.

O quadro está correto em manter PDD 2.0, Documento Mestre 2.0 e Manual 1.0 como EM_REVISAO, bem como os textos de Salmos 23/91 APROVADOS e estudos oficiais NÃO_INICIADOS.

## 5. Registro de Migração dos textos canônicos

O registro está corretamente em EM_AUDITORIA e mantém content_id/version pendentes quando não há evidência primária inequívoca. O SHA do arquivo é tratado como identidade técnica, não como versão editorial. Não preencher IDs por conveniência nem alterar o texto.

Os hashes e IDs registrados para Salmos 23/91 não foram revalidados nesta rodada; o relatório não os declara atuais. A pendência de identidade/versionamento deve seguir o fluxo de migração documental, sem reaprovação do texto.

## 6. Recomendações de correção na fonte

1. Atualizar `STATUS_DOS_DOCUMENTOS.md` para especificação v0.1.2 APROVADA, separando status do pacote GPT e dos estudos.
2. Corrigir ou marcar como histórica a seção 11 do Plano Mestre, que contradiz as atualizações posteriores sobre TE NÃO_INICIADO.
3. No TEMPLATE_TE, alterar apenas o rótulo textual “Status: RASCUNHO” para “Ao instanciar: iniciar como RASCUNHO”, preservando front matter `status: TEMPLATE`.
4. Manter política de backup como requisito; não declarar execução de backups/testes sem evidência.
5. Manter IDs/versões de Salmos 23/91 pendentes até evidência primária.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
