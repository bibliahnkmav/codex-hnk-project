# Décima quarta rodada — templates, checklist, protocolo e esquema conceitual

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos:** TEMPLATE_TE, TEMPLATE_TD, TEMPLATE_FE, TEMPLATE_FE_NA, checklist de produção/revisão/aprovação, protocolo v1.0.1, revisão consolidada do pacote, README de estudos, README do Banco Mestre e esquema conceitual do Banco Mestre.
- **Limite:** revisão documental de coerência e estrutura; não é auditoria de implementação técnica do Banco Mestre.

## 1. Templates — papéis e dependências

**TE** exige delimitação, contextos, testemunhos, análise lexical/gramatical, comparação de traduções, exposição, síntese, limites, mapa de afirmações/fontes, pendências e aprovação. O template pede fontes realmente examinadas, edições/localizações e direitos/licença.

**TD** exige identificação do TE aprovado e versão exata; a explicação deve seguir o TE, sem introduzir exegese nova sem revisão. Contribuição terapêutica e NA são condicionais, referenciadas e limitadas. Aplicações são realistas e não prescritivas.

**FE oficial** exige TE e TD aprovados, deriva diretamente do TD e mantém a linhagem TE. Tem roteiro de 20 minutos, exposição em dois ou três movimentos, aplicação, convite responsável e orientações ao pregador.

**FE-NA** usa corretamente `study_model: FOCADO_ESPIRITUALIDADE`, `delivery_context: NA_RECOVERY` e `content_variant: FE-NA`; é registro independente, contextual, com fontes oficiais de NA e limites contra estigma, coerção, promessa de cura ou substituição de tratamento.

## 2. Checklist e protocolo

O checklist confirma portões separados para TE, TD, FE e FE-NA, aprovação própria e revisão cruzada. O protocolo v1.0.1 estabelece:
- texto canônico não pode ser alterado durante a produção de estudos;
- exegese precede aplicação;
- afirmações técnicas devem ser rastreáveis;
- TE aprovado é pré-requisito de TD e FE-NA;
- FE oficial depende de TE e TD aprovados;
- publicação técnica/merge não substitui aprovação editorial;
- FE e FE-NA não são intercambiáveis.

O protocolo é identificado como APROVADO_PELO_RESPONSAVEL — PUBLICADO TECNICAMENTE. A especificação v0.1.2 é APROVADA por decisão separada. A aprovação de normas não aprova estudos específicos.

## 3. Esquema conceitual do Banco Mestre

O esquema separa corretamente:
- `passage_id`: identidade da passagem;
- `content_id`: identidade permanente de cada unidade editorial;
- `version`: revisão específica;
- `status`: estado editorial da versão;
- `content_type`: natureza editorial;
- `study_model`: TE/TD/FE, independente de content_type;
- `delivery_context` e `content_variant`: modalidade contextual como FE-NA;
- `legacy_id`: identificador histórico.

O esquema registra três modelos obrigatórios por passagem e não considera FE-NA um quarto modelo-base. Também reforça migração documental rastreável, sem inferir IDs ou versões por nome de arquivo/commit/status. O esquema continua conceitual, não é banco implementado.

## 4. Inconsistências documentais encontradas

### 4.1. README da área de estudos com status desatualizado

O arquivo `02_ESTUDOS/README.md` ainda declara a especificação operacional TE/TD/FE como “EM_REVISAO até aprovação formal”. Porém:
- a especificação `SPEC-ESTUDOS-HNK-001` está na versão 0.1.2 e marcada APROVADA;
- a DEC-2026-12-20-006 aprova formalmente a especificação;
- a revisão consolidada registra a aprovação explícita.

**Classificação:** inconsistência documental objetiva. Recomendação: atualizar somente a linha do README para refletir APROVADA v0.1.2, mantendo a ressalva de que estudos individuais não foram iniciados. A alteração deve ser realizada no fluxo editorial da fonte, não pelo CODEX.

### 4.2. Template TE: rótulo de status dentro do corpo

O front matter do `TEMPLATE_TE.md` usa `status: TEMPLATE`, corretamente definido pela política como estado do artefato-modelo. O bloco de orientação logo abaixo afirma “Status: RASCUNHO”. Isso pode ser lido como status do template, embora o texto queira orientar que a futura instância comece como rascunho.

**Classificação:** ambiguidade editorial de metadados, não erro no status formal do template. Recomendação: substituir o rótulo por “Ao instanciar: iniciar como RASCUNHO”, sem alterar `status: TEMPLATE`.

### 4.3. Revisão consolidada afirma README alinhado, mas o arquivo ainda contém status antigo

A revisão consolidada declara que o README foi alinhado e atualizado, mas o conteúdo atual do README mantém a especificação como EM_REVISAO. Isso indica que a revisão não foi refletida no README atual, ou que a atualização posterior não foi sincronizada.

**Classificação:** divergência entre relatório de revisão e arquivo vigente. Deve ser corrigida por atualização versionada na fonte e registrada no changelog/histórico.

### 4.4. Guia Mestre mantém instrução de branch/PR, mas repositório é fonte oficial

O Guia Mestre instrui a criar branch e Pull Request para atualizações. Isso é um fluxo de governança, não uma inconsistência com a autoridade do GitHub. O CODEX deve respeitar o procedimento da fonte; esta auditoria não altera essa política.

## 5. Direitos e integração no CODEX

Templates e protocolo contêm estruturas autorais e especificações aprovadas. A DEC-2026-12-20-006 não concede direitos de reprodução/distribuição ao CODEX ou Portal. Integração segura: registrar referência, versão, status, dependências, hashes e análise original; não espelhar templates ou texto integral sem autorização específica de reprodução/licença.

## 6. Conclusão

A arquitetura dos templates e do esquema conceitual é coerente com a cadeia TE → TD → FE oficial e com FE-NA como modalidade contextual. Os dois achados de correção prioritária são: README de estudos com status obsoleto e rótulo ambíguo “Status: RASCUNHO” no corpo do template TE. Também existe divergência entre o README vigente e a revisão consolidada que afirma tê-lo alinhado.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV. A recomendação é encaminhar as correções ao fluxo editorial da fonte, sem o CODEX escrever no repositório independente.
