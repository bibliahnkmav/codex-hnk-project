# HNK CODEX — Tríade I M90

> Kether · Chokhmah · Binah · successor canônico Atziluth 109/109

## Acesse o grimório

**[ABRIR O GRIMÓRIO CODEX-HNK — ÍNDICE MESTRE](GRIMORIO.md)**  
[Mapa de Cobertura Editorial V0.1](docs/product/CODEX_HNK_EDITORIAL_COVERAGE_MAP_V0.1.md)  
[Crosswalk Editorial 7×7 V0.1](docs/product/CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.1.md)  
[Inventário Atziluth — 34 unidades V0.1](docs/product/ATZILUTH_34_UNIT_EDITORIAL_INVENTORY_V0.1.md)  
[Crosswalk Editorial 7×7 V0.2](docs/product/CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.2.md)

O CODEX-HNK é um grimório teórico e prático construído diretamente neste repositório. O índice mestre organiza fundamentos, pilares, biblioteca, domínios, pesquisas, métodos, práticas, cânone, laboratório e governança. O aplicativo é um consumidor futuro; não é necessário para estudar ou consultar o CODEX.


## Estado executivo — 2026-12-19

O HNK CODEX está sendo consolidado como núcleo independente de conteúdo, regras, contratos, dados e governança. O repositório canônico de trabalho é `bibliahnkmav/codex-hnk-project`. O foco desta fase é concluir e validar esse núcleo diretamente no GitHub. Aplicativos e integrações externas serão tratados depois, como consumidores dos contratos publicados, sem se tornarem fontes de autoridade.

### Verdades de estado

Os estados de domínio abaixo são o último snapshot executivo registrado em 2026-09-18. Antes de usá-los para decisões operacionais, revalidar os respectivos gates, evidências e registros atuais no repositório.

- a RC1 histórica `HNK_M90_TRIADE_I_FINAL_RC1` permanece **NOT RECOVERED**; nenhum snapshot ausente é representado como recuperado;
- o sucessor canônico em `content/canon/atziluth/` possui cobertura editorial/auditada **109/109**;
- Kether (001–036) está estruturalmente implementada;
- Chokhmah (037–072) está estruturalmente implementada, mas a sequência permanece bloqueada por `DAY045_FINAL_QA_LOCK`;
- Portal073 está **APPROVED_NOT_PUBLISHED**;
- Binah runtime/progressão (074–109) ainda não está liberada;
- Há implementações Web e Mobile existentes no monorepo, tratadas nesta fase apenas como consumidores/referências; a expansão de aplicativos fica posterior à conclusão do núcleo CODEX;
- GitHub Actions está disponível; cada execução deve ser avaliada por seus logs e resultados reais. `runner_id=0` / `steps=[]` significa não executado, nunca PASS;
- o estado de produção atual não é inferido de merge, build parcial, aprovação editorial ou ausência de erro.

## Gargalo registrado no snapshot de 2026-09-18

A sequência abaixo é histórica e precisa ser revalidada no registro atual de gates antes de ser tratada como gargalo vigente.

```
DAY045 FINAL QA
      ↓
PORTAL073 G7/G8
      ↓
PUBLISH PORTAL073
      ↓
DAY074 / BINAH
      ↓
074–109 RUNTIME
      ↓
PREMIUM VISUAL PASS
      ↓
ATZILUTH GOLD / PORTAL109
```

Nenhuma nova camada de infraestrutura deve substituir o fechamento desses gates.

## Fronteiras de autoridade

```
SOURCE ≠ HNK_CANON
MATCH ≠ RELEASE_ACCEPTED
RELEASE_ACCEPTED ≠ DEPLOYMENT_APPROVED
DEPLOYMENT_APPROVED ≠ DEPLOYMENT_EXECUTED
DEPLOYMENT_EXECUTED ≠ PRODUCTION_ACCEPTED
```

Decisões humanas permanecem explícitas e registradas; máquinas podem validar integridade/estado, mas não fabricar Human Gate.

## Consumidores existentes

- `apps/web` — Next.js / React / TypeScript; implementação existente, não fonte de cânone.
- `apps/mobile` — Expo / React Native; implementação existente, não fonte de cânone.
- Novos aplicativos, integrações e serviços serão desenvolvidos somente após o núcleo CODEX estar concluído e seus contratos de consumo estabilizados.

## Contratos e arquitetura do núcleo

O workspace inclui contratos e runtimes compartilhados para cânone, quests, áudio, progressão, Vault, evidência, pesquisa, release, deploy e produção. O `@hnk/quest-engine` atua como ponto de integração para vários desses contratos.

Referências centrais:

- `docs/architecture/HNK_CANON_CONTENT_RESOLVER_V1.md` — resolução imutável de blocos canônicos;
- `docs/architecture/HNK_COMPLETION_SERVICE_CONTRACT_V2.md` — contrato atual de conclusão V2 do Dia 001 e limites de implantação;
- `docs/architecture/HNK_COMPLETION_SERVICE_CONTRACT_V1.md` — registro histórico do desenho inicial.

## QA / execução

GitHub Actions pode validar contratos e integridade do repositório. Um resultado PASS não prova implantação de banco, execução de migração, aceitação de produção ou liberação editorial. A presença de um arquivo SQL no repositório não significa que ele foi aplicado a um banco.

O estado correto para workflows GitHub com `runner_id=0`, `steps=[]` e ausência de log é:

```
NOT_EXECUTED_PRESTEP_INFRA_FAILURE
```

Isso não é PASS nem code FAIL.

O runbook executável da fronteira Chokhmah está em:

`docs/qa/chokmah/HNK_CHOKMAH_RELEASE_GATE_EXECUTION_V1.md`

O snapshot executivo consolidado está em:

`docs/status/HNK_CODEX_EXECUTION_FIRST_STATUS_2026-09-18.md`

## Regra operacional atual

**CODEX-core-first.** Prioridade: concluir e estabilizar conteúdo, contratos, regras, dados, proveniência, validação e governança no repositório. Depois, aplicativos e sistemas poderão consumir interfaces versionadas. Nenhum consumidor poderá redefinir o cânone ou a lógica central.


### Inventários editoriais do grimório
- [Inventário das 22 Letras HNK V0.1](docs/product/HNK_22_LETTERS_EDITORIAL_INVENTORY_V0.1.md)
- [Crosswalk Editorial 7×7 V0.3](docs/product/CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.3.md)

- [Revisão Textual Comparativa do Sêfer Yetzirá V0.1](docs/research/yetzirah/HNK_SEFER_YETZIRAH_COMPARATIVE_REVIEW_V0.1.md)

- [Preparação da Colação Textual com Hayman V0.1](docs/research/yetzirah/HNK_HAYMAN_COLLATION_PREPARATION_V0.1.md) — pesquisa documental; colação integral pendente.
