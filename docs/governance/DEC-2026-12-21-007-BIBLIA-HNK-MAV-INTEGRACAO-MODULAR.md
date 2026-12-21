# DEC-2026-12-21-007 — Integração modular da Bíblia HNK-MAV ao CODEX-HNK

- **Data:** 2026-12-21
- **Status:** APROVADA PELO PROPRIETÁRIO (AS)
- **Autoridade:** determinação expressa do proprietário nesta conversa.
- **Repositório de destino:** `bibliahnkmav/codex-hnk-project`
- **Repositório-fonte:** `bibliahnkmav/biblia-hnk-mav`

## 1. Decisão vigente

A Bíblia HNK-MAV permanece um projeto independente, com repositório próprio e autoridade editorial própria. O CODEX-HNK está autorizado e deve consultar, utilizar, organizar e incorporar materiais relevantes provenientes do repositório Bíblia HNK-MAV em módulos e estruturas próprias do CODEX-HNK.

A forma aprovada é **integração modular**, não espelhamento integral automático do repositório-fonte.

## 2. Limite inviolável do repositório-fonte

O CODEX-HNK deve tratar `bibliahnkmav/biblia-hnk-mav` como fonte externa somente para leitura. Não executar nesse repositório operações de escrita, atualização, exclusão, criação de branches, commits, PRs, tags, issues ou alterações de configuração. A manutenção editorial permanece no projeto Bíblia HNK-MAV.

## 3. Regras de incorporação no CODEX-HNK

1. Incorporar somente materiais pertinentes às responsabilidades e aos módulos do CODEX-HNK; não copiar indiscriminadamente o repositório inteiro.
2. Preservar identidade autoral e editorial HNK-MAV; conteúdo bíblico não se torna automaticamente cânone, doutrina ou conteúdo nativo do CODEX.
3. Distinguir fonte original, cópia de referência, adaptação, síntese, metadado e implementação.
4. Registrar para cada material incorporado: repositório-fonte, caminho original, commit SHA, blob SHA, data de captura, versão/status editorial da fonte, caminho de destino e transformações efetuadas.
5. Preservar decisões aprovadas, estados de revisão e histórico. Não promover minutas, estudos não oficiais ou hipóteses a material aprovado.
6. Não modificar silenciosamente textos bíblicos aprovados, estudos ou decisões editoriais. Qualquer adaptação deve ser explicitada e rastreável.
7. Verificar direitos, licenças e possibilidade de redistribuição antes de copiar material de terceiros contido no repositório.
8. Mudanças no repositório-fonte não são sincronizadas automaticamente: cada atualização deve ser comparada, classificada e registrada antes de atualizar a cópia/adaptação no CODEX.
9. A incorporação no CODEX não transfere para ele a autoridade de aprovar textos bíblicos ou estudos HNK-MAV.

## 4. Relação com decisões anteriores

Esta decisão **supersede** as passagens anteriores do roteiro, auditoria e histórico de remediação que afirmavam exclusão total de consulta, uso, integração ou incorporação da Bíblia HNK-MAV no CODEX-HNK.

Permanecem válidas e são reafirmadas:
- a independência institucional e editorial dos dois projetos;
- a proibição de modificar o repositório-fonte da Bíblia;
- a preservação da separação entre CODEX-HNK e HNK-KODE;
- a necessidade de governança, proveniência e aprovação explícita.

As alterações anteriores no catálogo, Portal, Product Brief, First Journey e contratos não são revertidas automaticamente por esta decisão. Elas serão reavaliadas individualmente, preservando melhorias técnicas não relacionadas e evitando restauração indiscriminada.

## 5. Forma de trabalho aprovada

A primeira etapa é inventariar o repositório-fonte em modo somente leitura, classificar materiais por domínio e finalidade e criar um registro de proveniência no CODEX-HNK. A seleção dos primeiros conteúdos a serem copiados/adaptados e sua eventual disponibilização em produto/runtime será objeto de avaliação específica, sem presumir autorização para alterar textos ou decisões editoriais.

## 6. Evidência de origem consultada nesta decisão

- Repositório-fonte: `https://github.com/bibliahnkmav/biblia-hnk-mav`
- Branch: `main`
- Commit fonte consultado: `29c8ed7e97a867b9de629f0c161ffe212577a059`
- Árvore Git fonte: `29c8ed7e97a867b9de629f0c161ffe212577a059`
- Inventário obtido: 160 caminhos, 135 blobs e 25 diretórios.
- Repositório CODEX-HNK: `https://github.com/bibliahnkmav/codex-hnk-project`
- HEAD do CODEX consultado antes desta decisão: `65a00081875cc08b0b7e24d7840c84dd1aaf4118`

Nenhuma escrita foi realizada no repositório-fonte.
