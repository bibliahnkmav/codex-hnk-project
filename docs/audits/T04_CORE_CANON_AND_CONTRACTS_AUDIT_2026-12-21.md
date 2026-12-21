# T04 — Auditoria do Núcleo Canônico e dos Contratos CODEX-HNK

- **Data:** 2026-12-21
- **Etapa:** Tarefa 04 do roadmap de dez tarefas
- **Status:** AUDITORIA DOCUMENTAL CONCLUÍDA; REMEDIAÇÕES TÉCNICAS PENDENTES
- **Branch:** `main`
- **Escopo:** CODEX-HNK
- **Autoridade:** aprovação de início AS recebida do proprietário
- **Limite:** nenhuma alteração em HNK-KODE ou Bíblia HNK-MAV; nenhum texto canônico HNK foi modificado.

## 1. Objetivo

Auditar a integridade e a coerência do núcleo canônico e dos contratos relacionados a:

- schemas e contratos de interoperabilidade;
- registries canônicos e gates humanos;
- proveniência e registro de fontes;
- evidências, sínteses e revisão de claims;
- Canon Resolver;
- Lucidity e sua integração;
- validação automatizada, testes e CI;
- fronteiras entre fonte, hipótese, evidência, decisão humana, cânone e implementação.

A auditoria distingue fatos observados no repositório, regras documentadas, resultados de validação estática e itens que dependem de execução local, banco remoto ou decisão humana.

## 2. Método e cobertura real

A árvore Git recursiva da branch principal apresentou **3.291 entradas**. A partir dela foi delimitado um conjunto de **92 arquivos** ligados diretamente a schemas, contratos, registries, proveniência, evidência, cânone, APIs e testes.

Foram lidos integralmente, entre outros:
- os dois schemas em `schemas/`;
- o schema de admissão canônica;
- o schema descritivo do Knowledge Graph;
- os registries de fontes internas e biblioteca;
- os documentos de Canon Resolver, Evidence Ledger, Evidence Synthesis e Claim Dossier/Review Gate;
- os documentos de integração Lucidity L1/L2;
- ADR-004;
- implementação e testes do pacote Lucidity;
- implementação e declarações de tipo do pacote Canon Contract;
- módulos de admissão e Human Gate;
- rotas de API de cânone, evidência, claims, decisões e Human Gate;
- scripts de validação do Knowledge Graph e proveniência;
- auditorias anteriores de segurança e integridade.

Também foram feitas verificações estruturais independentes sobre os JSON de registries e graph descritos na seção 4.

**Limite de cobertura:** esta é uma auditoria documental e estática direcionada. Não representa leitura linha a linha dos 3.291 caminhos, nem validação formal de todos os 92 arquivos, nem execução do monorepo.

## 3. Resultado executivo

O repositório apresenta boas separações conceituais em áreas importantes:
- fonte não recebe autoridade automaticamente;
- experiência, interpretação, evidência e cânone são dimensões distintas;
- Human Gate é separado de recomendação automática;
- Evidence Ledger e Evidence Synthesis não declaram verdade, causalidade ou prova metafísica;
- Canon Resolver preserva identidade e imutabilidade do texto canônico;
- rotas privadas do Research Lab exigem habilitação explícita e token Bearer, com respostas `private, no-store`.

Entretanto, a auditoria encontrou uma divergência prioritária entre o JSON Schema Lucidity V1 e a implementação executável V1. Também identificou lacunas de formalização, validação automática e rastreabilidade de fontes.

**Conclusão:** o núcleo contém contratos conceitualmente sólidos, mas não pode ser declarado integralmente estabilizado enquanto a divergência Lucidity não for resolvida e os gates de validação forem fortalecidos.

## 4. Verificações estruturais realizadas

### 4.1 Registries de fontes

`data/library/library.sources.registry.json`:
- `source_count` declarado: 26;
- registros efetivos: 26;
- IDs duplicados: nenhum;
- metadados básicos ausentes (ID, título, formato ou estado): nenhum;
- todos os 26 registros estão em `INVENTORIED`;
- todos indicam `TITLE_FROM_UPLOAD; CONTENT_AUDIT_PENDING`.

Interpretação: o inventário está coerente com sua própria declaração, mas não deve ser tratado como corpus auditado. Não há autorização para transformar os títulos inventariados em afirmações extraídas ou evidência de conteúdo.

`data/library/internal.sources.registry.json`:
- 7 fontes de repositórios;
- IDs duplicados: nenhum;
- todas estão marcadas `VERIFIED`.

Lacuna: os registros não apresentam, no objeto de fonte, commit SHA, branch/ref, caminho específico verificado e timestamp de verificação. O estado `VERIFIED` não é plenamente reproduzível a partir do registro isolado.

### 4.2 Matriz HNK 7×7

`data/library/hnk-7x7.registry.json`:
- 49 domínios;
- nenhum ID de domínio duplicado;
- todos os registros examinados contêm arrays de relações e links HNK.

A matriz 7×7 permanece um artefato de arquitetura V1 com estado próprio. A proposta V2 avaliada na T03 não a substitui automaticamente.

### 4.3 Canon Research 001 e Human Gate

- Manifesto canônico: 22 registros.
- Human Gate: 22 decisões de promoção `PROMOTE_TO_HNK_CANON`.
- Cada `source_item_id` canônico tem promoção correspondente.
- Nenhuma promoção examinada ficou sem registro canônico.
- Não foram encontrados IDs de origem duplicados no manifesto.

A implementação do Canon Contract também verifica estado `HNK_CANON`, autoridade `HNK_AUTHORED`, preservação dos registros-fonte, ausência de herança de autoridade histórica, aprovação humana e consistência de aprovador/data, além da contagem de 22 itens.

Limite: a validação não demonstra por si só que os metadados `source_human_gate` e `source_batch` do manifesto correspondam, por ID e caminho, à aprovação/batch carregados. Essa relação deve ser validada explicitamente.

### 4.4 Knowledge Graph gerado

`data/library/knowledge-graph.generated.json`:
- 85 nós;
- 28 arestas;
- 26 nós de fonte SRC-*;
- todos os nós SRC-* examinados existem no registry de fontes;
- todos os endpoints das arestas existem;
- todas as 28 arestas possuem `edge_id`, `from`, `relation`, `to`, `provenance.source_id`, `provenance.locator` e `status`;
- relações e estados estão dentro dos vocabulários declarados no schema.

As arestas examinadas usam `DERIVED_FROM` e `INDEXED_IN`. Não foram detectadas arestas malformadas nessa amostra gerada.

O schema do Knowledge Graph é um contrato descritivo próprio, não um JSON Schema formal com `$schema` e validação padrão. O builder e o validador de integridade impõem parte das regras por código. É necessário evitar afirmar que o grafo inteiro foi validado por JSON Schema.

## 5. Achados e classificação

### F-01 — Divergência entre JSON Schema Lucidity V1 e implementação V1

**Severidade:** CRÍTICA / BLOQUEIA ESTABILIZAÇÃO DO CONTRATO  
**Evidência:** `packages/lucidity-contract/lucidity-record-v1.schema.json`, `packages/lucidity-contract/src/index.mjs`, `packages/lucidity-contract/src/index.test.mjs`, `packages/lucidity-contract/README.md`.

O JSON Schema exige:
- `id`;
- `kind`;
- `statement`;
- `status`;
- `provenance`;
- `epistemic`;
- `audit`.

A implementação `createLucidityRecord()` emite:
- `schemaVersion`;
- `subjectId`;
- `subjectType`;
- `state`;
- `axes`;
- `sourceRefs`, `practiceRefs`, `evidenceRefs`, `interpretationRefs`, `contestationRefs`, `reviewRefs`, `canonRefs`;
- `provenance`.

A implementação não emite `id`, `kind`, `statement`, `status`, `epistemic` ou `audit`. O schema, por sua vez, não define `schemaVersion`, `subjectId`, `subjectType`, `state` ou `axes`.

O README afirma que todo registro possui identidade, statement, proveniência e audit version. O runtime permite criar registros sem proveniência e não cria metadados de auditoria. `assertLucidityRecord()` verifica apenas parte das invariantes do objeto runtime.

Os testes existentes validam o formato produzido pelo runtime, mas não carregam nem validam instâncias contra o JSON Schema.

**Impacto:** há duas interpretações incompatíveis de “Lucidity Record V1”. Consumidores que sigam o schema não conseguem consumir diretamente o objeto produzido pelo runtime; consumidores do runtime não conseguem validar o objeto pelo schema publicado.

**Remediação recomendada:**
1. decidir qual modelo de registro é a fonte normativa: o schema documental (id/kind/statement/status/provenance/epistemic/audit) ou o runtime atual (subjectId/state/axes e referências);
2. não tentar combinar campos por adição superficial; publicar uma especificação única e mapeamento explícito;
3. versionar mudança incompatível como V2, ou declarar formalmente que o schema atual é obsoleto e substituí-lo, preservando histórico;
4. implementar validação runtime contra o schema escolhido;
5. criar testes positivos e negativos de conformidade, incluindo campos ausentes, estado inválido, referências obrigatórias, autoridade e supersessão;
6. atualizar README, tipos, exports e consumidores.

**Estado:** ABERTO — requer decisão técnica/arquitetural antes de implementação.

### F-02 — Schemas de hierarquia e interoperabilidade excessivamente permissivos em níveis internos

**Severidade:** ALTA  
**Evidência:** `schemas/hnk-system-hierarchy.v1.schema.json` e `schemas/knowledge-object-interoperability.v1.schema.json`.

O schema de hierarquia fecha o objeto raiz com `additionalProperties: false`, mas não fecha explicitamente alguns objetos aninhados, como `systems.codex`, `systems.kode`, `systems.verse` e `organization`. Assim, propriedades inesperadas podem ser aceitas em níveis onde o contrato parece querer estrutura fechada.

O schema de interoperabilidade não declara `additionalProperties: false` na raiz. Além disso, não há condicionais que relacionem estados de ciclo de vida a níveis de autoridade. Por exemplo, o schema não impede sozinho uma combinação semanticamente incoerente de `lifecycle = CANON` com nível de autoridade que não seja canônico.

**Remediação recomendada:** fechar objetos onde a evolução de campos deve ser controlada; declarar explicitamente campos extensíveis quando necessário; acrescentar condicionais de consistência entre lifecycle, authorityLevel, evidenceState e projectScope; adicionar fixtures negativas e positivas.

**Estado:** ABERTO — proposta de endurecimento, sem mudança automática do vocabulário aprovado.

### F-03 — Proveniência de fontes internas não é reproduzível no próprio registry

**Severidade:** ALTA  
**Evidência:** `data/library/internal.sources.registry.json`.

O estado `VERIFIED` aparece sem commit SHA, ref/branch, caminho auditado ou timestamp. O registry preserva a identidade do repositório, mas não permite reconstruir qual snapshot foi verificado.

**Remediação recomendada:** adicionar campos opcionais/obrigatórios conforme tipo de fonte: `repository`, `ref`, `commit_sha`, `verified_at`, `verified_paths`, `verification_method`, `verified_by`; preservar o histórico de verificações e distinguir “repositório existe” de “conteúdo específico foi auditado”.

**Estado:** ABERTO — não reclassificar retrospectivamente os sete registros sem evidência de snapshot.

### F-04 — Inventário da biblioteca permanece em estado de metadados, não de conteúdo auditado

**Severidade:** MÉDIA / CONTROLE DE ESTADO  
**Evidência:** `data/library/library.sources.registry.json`.

Os 26 registros estão coerentes como inventário e explicitam `CONTENT_AUDIT_PENDING`. A lacuna é operacional: os consumidores e relatórios devem preservar essa distinção e não apresentar títulos/IDs como fontes cujo conteúdo foi lido, extraído ou verificado.

**Remediação recomendada:** manter estados de ingestão separados (inventariado, bytes acessíveis, extraído, conteúdo auditado, metadados completos, direitos verificados); adicionar digest do arquivo e metadados bibliográficos apenas após confirmação.

**Estado:** CONTROLADO COMO PENDÊNCIA; não é erro de contagem.

### F-05 — Canon Contract sem suíte de testes de pacote identificada

**Severidade:** MÉDIA  
**Evidência:** `packages/canon-contract/package.json` e `packages/canon-contract/src/index.mjs`.

O pacote declara `typecheck` e `build`, mas não declara script de teste próprio e não foi identificado arquivo de teste em seu diretório. A função `validateHnkCanonContract()` tem verificações internas, mas não há, no pacote, suíte dedicada observada que cubra:
- manifesto malformado;
- metadados de aprovação/batch divergentes;
- IDs duplicados;
- decisão ausente ou alterada;
- fonte não correspondente;
- tentativa de promover item sem Human Gate.

**Remediação recomendada:** criar suíte de contrato com fixtures isoladas e testes de regressão para os gates de promoção; verificar também a consistência entre manifesto, Human Gate, batch e registro-fonte.

**Estado:** ABERTO.

### F-06 — Rotas de leitura apresentam validação de forma inconsistente

**Severidade:** MÉDIA  
**Evidência:** `apps/web/app/api/research/decisions/route.ts`, `apps/web/app/api/research/canon/route.ts`, `apps/web/app/api/research/human-gate/route.ts`.

A rota de decisões calcula a validação, mas só a inclui na resposta sem filtros; respostas filtradas omitem o objeto `validation`. A rota Human Gate inclui validação em ambas as formas. A rota de cânone inclui validação, mas responde HTTP 200 mesmo quando `validation.ok` for falso.

A resposta 200 do Canon pode ser útil para diagnóstico, mas precisa ser uma decisão explícita: dados inválidos devem ser exibidos como diagnóstico, ou o endpoint deve falhar fechado para consumidores que possam interpretar o retorno como conteúdo confiável?

**Remediação recomendada:** padronizar envelope de resposta; incluir validação sempre; distinguir endpoint de diagnóstico de endpoint de consumo; definir status HTTP e sinalização de bloqueio quando a validação falhar.

**Estado:** ABERTO — política de API necessária.

### F-07 — Tipos públicos do Canon Contract enfraquecem enumerações

**Severidade:** BAIXA/MÉDIA  
**Evidência:** `packages/canon-contract/src/index.d.ts`.

Campos como `outcome: "PROMOTE_TO_HNK_CANON" | string` e `resulting_status: "HNK_CANON" | string` equivalem, na prática, a `string`, perdendo a restrição de tipo pretendida.

**Remediação recomendada:** declarar união literal exata para valores conhecidos e uma estratégia explícita para compatibilidade futura, sem usar `| string` quando a intenção é bloquear valores não reconhecidos.

**Estado:** ABERTO.

## 6. Controles positivos confirmados

1. O Evidence Ledger declara explicitamente que mede cobertura de requisitos, não verdade, causalidade ou prova metafísica.
2. Evidence Synthesis agrupa por assinatura exata de métrica e não combina métricas heterogêneas em escore único.
3. Claim Dossier exige classificação humana de relevância e preserva lacunas/conflitos.
4. Evidence Review Gate exige sinal humano explícito e mantém `machine_can_decide = false`.
5. O Canon Contract não herda autoridade histórica automaticamente e requer decisão humana para promoção.
6. Canon Resolver fixa SHA da fonte, IDs de blocos e hashes de conteúdo; mudança canônica exige nova fonte/manifesto e gates de CI.
7. ADR-004 mantém separada a ontologia declarada do HNK e a capacidade de observação do software, sem alegar que a instrumentação prove toda a ontologia.
8. As rotas privadas inspecionadas verificam habilitação por variável de ambiente, token Bearer e comparação em tempo constante; as respostas usam `private, no-store`.
9. O Knowledge Graph gerado preserva `SOURCE_ASSERTED` e `HNK_CANDIDATE` em relações derivadas, sem promover automaticamente conteúdo de fonte a cânone.

## 7. Matriz de contratos e gates

| Contrato/área | Versão/estado observado | Evidência automatizada observada | Resultado da auditoria |
|---|---|---|---|
| Hierarquia HNK | schema V1 + JSON V1 | Não foi identificada suíte específica | Instância coerente; schema aninhado permissivo |
| Knowledge Object Interoperability | schema V1 | Não foi identificada suíte específica | Schema raiz permissivo e condicionais insuficientes |
| Codex Admission Item | schema V1 | Validador runtime de admissão | Estrutura-base presente; política de extensibilidade precisa ser explícita |
| Knowledge Graph | schema descritivo V1 + builder | script de integridade HNK40/graph | Amostra gerada consistente; schema não é JSON Schema formal |
| Source Registries | V1 | checagens estáticas e scripts parciais | Inventário consistente; snapshot verificável incompleto |
| Canon Contract | V1 | validação runtime; sem suíte de pacote identificada | Gates úteis; cobertura de teste insuficiente |
| Lucidity | schema V1 + runtime V1 | testes unitários apenas do runtime | **Divergência crítica** |
| Evidence Ledger | V1 | suíte própria no pacote | Contrato metodológico claro; execução não realizada nesta auditoria |
| Evidence Synthesis | V1 | pacote/contratos identificados | Agrupamento exato preserva heterogeneidade; execução não realizada |
| Claim Dossier / Review Gate | V1 | suítes próprias nos pacotes | Separação humana/máquina clara; execução não realizada |
| Canon Resolver Day 001 | V1 | workflow/script Golden | SHA, blocos e hashes definidos; não executado nesta auditoria |
| API Research Lab | rotas privadas | inspeção estática | Auth e no-store observados; envelope de validação inconsistente |

## 8. Plano de estabilização recomendado

### Prioridade P0 — Resolver antes de declarar núcleo estável
1. Definir o contrato normativo Lucidity V1 e a estratégia de versionamento da divergência.
2. Fazer schema, runtime, tipos, README e testes expressarem o mesmo modelo.
3. Adicionar testes de conformidade schema ↔ runtime.
4. Garantir que falha de validação impeça promoção ou consumo como estado válido.

### Prioridade P1 — Fortalecer proveniência e autoridade
1. Acrescentar snapshot verificável aos registros de repositórios internos.
2. Endurecer schemas de hierarquia e interoperabilidade.
3. Validar vínculo explícito manifesto ↔ Human Gate ↔ batch ↔ fonte.
4. Adicionar testes dedicados ao Canon Contract.
5. Padronizar envelopes e política fail-closed das rotas.

### Prioridade P2 — Qualidade e manutenção
1. Corrigir as uniões literais nos tipos públicos.
2. Definir estados de ingestão da biblioteca sem confundir inventário com auditoria de conteúdo.
3. Criar matriz de consumidores, owners, dependências e política de versão para cada contrato.
4. Incluir fixtures de regressão para mudanças futuras.

## 9. Decisões reservadas ao proprietário

A auditoria não decide:
- se o modelo normativo de Lucidity será o schema documental atual ou o runtime atual;
- se a incompatibilidade exigirá V2 ou substituição formal do schema V1;
- quais contratos existentes podem receber endurecimento compatível sem nova aprovação;
- qual política de resposta será adotada para endpoints de diagnóstico de cânone inválido;
- se a biblioteca receberá ingestão/auditoria de conteúdo em lotes nesta tarefa ou em etapa posterior.

Nenhum conteúdo canônico foi alterado. Nenhum fundamento ontológico foi reescrito. Nenhum contrato foi silenciosamente promovido, depreciado ou substituído.

## 10. Execução e limites de teste

Esta auditoria não executou:
- `pnpm test`, `pnpm typecheck`, `pnpm build` ou `pnpm check`;
- testes de integração contra Supabase;
- leitura do schema remoto, RLS, grants ou triggers em produção;
- E2E em navegador ou dispositivo;
- validação de deploy/produção.

Os resultados estruturais descritos na seção 4 foram calculados sobre os JSON baixados do branch `main`, por leitura e comparação de dados. Não devem ser descritos como execução dos scripts de CI do repositório.

## 11. Conclusão

A auditoria documental da T04 está concluída e seus achados estão classificados. A estabilização técnica integral ainda não está concluída: F-01 exige decisão e remediação antes de declarar Lucidity V1 consistente; F-02 a F-07 formam o backlog de endurecimento e cobertura.

**Estado final da etapa:** AUDITORIA CONCLUÍDA; REMEDIAÇÕES PENDENTES DE DELIBERAÇÃO. A T04 pode ser encerrada como auditoria com pendências rastreáveis, mas o núcleo não deve ser certificado como integralmente estabilizado até que o bloqueio crítico seja resolvido e testado.
