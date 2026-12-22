# Lucidity V2 V0.3 — Relatório de validação formal dos schemas

- **Data:** 2026-12-22
- **Etapa:** 1 — Validação formal do contrato Record/Event
- **Autorização:** proposta Lucidity V2 Implementation Authorization V0.1, aprovada pelo proprietário por AS em 2026-12-22
- **Base normativa:** DEC-2026-12-22-011
- **Estado:** ETAPA 1 EXECUTADA; TESTES V2 APROVADOS
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Resultado executivo

Os schemas Lucidity V2 Record V0.3 e Event V0.3 passaram pela validação estrutural com Ajv 8.17.1, configurado para JSON Schema Draft 2020-12 e com suporte a formatos via ajv-formats 3.0.1.

A suíte V2 concluiu com **21 testes aprovados e 0 falhas**. O Event resolveu sua referência externa para o schema Record V0.3 registrado pelo `$id`.

A execução foi realizada no GitHub Actions:
- Workflow: [Lucidity V2 contract validation](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51044031216)
- Commit testado: `318a4b09c0b76f393703ec053adc739ce9c6bbec`
- Resultado do workflow: SUCCESS.

## 2. Escopo executado

- Validação dos dois documentos de schema contra o meta-schema Draft 2020-12.
- Compilação dos schemas pelo Ajv 2020.
- Registro do Record V0.3 pelo seu `$id` e resolução do `$ref` externo utilizado pelo Event.
- Fixtures positivas e negativas para estrutura, campos obrigatórios, enums, formatos date-time, propriedades adicionais, autoridade, revisão, digests, changeSet, sequência e referências.
- Execução separada da suíte legada V1 como informação de regressão, sem alterar seu runtime ou seus testes.

## 3. Ferramentas e reprodutibilidade

- Node.js 22.
- Ajv `8.17.1`.
- ajv-formats `3.0.1`.
- Test runner nativo `node:test`.

Comandos reproduzíveis a partir da raiz do repositório:

```sh
npm install --no-save --no-package-lock ajv@8.17.1 ajv-formats@3.0.1
node --test packages/lucidity-contract/src/v2-schema.test.mjs
```

Para executar também a suíte legada V1:

```sh
node --test packages/lucidity-contract/src/index.test.mjs
```

O pacote disponibiliza o comando `test:v2-contract`; a instalação das ferramentas acima é necessária antes de executá-lo.

## 4. Cobertura e resultados V2

| Grupo | Testes | Resultado |
|---|---:|---|
| Meta-schema Record/Event e resolução do $ref | 3 | 3 aprovados |
| Fixtures Record V0.3 | 10 | 10 aprovados |
| Fixtures Event V0.3 | 8 | 8 aprovados |
| **Total V2** | **21** | **21 aprovados / 0 falhas** |

Os fixtures válidos cobrem:
- Record mínimo documental;
- Record com decisão explícita TW e canonRef;
- Record com revisão rejeitada no escopo;
- Event RECORD_CREATED;
- Event RECORD_UPDATED.

Os fixtures inválidos cobrem:
- ausência de recordId;
- enum desconhecido;
- HNK_APPROVED sem decisão;
- REVIEWED sem objeto review;
- propriedade adicional não permitida;
- formato date-time inválido;
- REVOKED sem referência de decisão anterior;
- sequência/versão incompatível para criação ou atualização;
- operação ADD com campo before;
- referência tipada inválida;
- digest malformado;
- evento de autoridade executado por ator SYSTEM.

## 5. Resultado separado da suíte legada V1

A suíte V1 executada como verificação informativa terminou com **5 testes aprovados e 2 falhas**. As duas falhas estão em `packages/lucidity-contract/src/index.test.mjs` e não foram introduzidas por alteração do runtime V1 nesta etapa:

1. O teste `does not permit approval without explicit TW authority` espera que a mensagem mencione `approvedBy=TW`, mas a função atual rejeita primeiro a ausência de `canonDecision`.
2. O teste `accepts canonical approval only with explicit authority` monta um registro HNK_APPROVED com `authority.approvedBy=TW`, mas sem `canonDecision`; o runtime atual exige essa decisão explícita.

O runtime V1 e seus testes não foram modificados. A etapa não corrige nem reinterpreta V1. O workflow separa essa suíte como informativa e mantém o gate V2 independente.

## 6. Aviso de instalação

A instalação temporária do validador no GitHub Actions reportou uma vulnerabilidade moderada no conjunto de pacotes instalado, sem detalhar o advisory no resumo do job. As dependências foram instaladas sem salvar alterações no package manifest ou lockfile. Recomenda-se avaliação específica do advisory antes de transformar essas ferramentas em dependências permanentes; esse aviso não altera o resultado funcional dos 21 testes.

## 7. Limites do resultado

Esta validação comprova:
- conformidade estrutural dos schemas com Draft 2020-12;
- compilação dos dois schemas pelo validador;
- resolução da referência externa Event→Record;
- comportamento esperado nos fixtures cobertos.

Ela **não** comprova:
- runtime V2, tipos, Bridge, Telemetry, APIs, UI ou consumidores;
- unicidade global/transacional de IDs;
- continuidade global de sequência, replay, idempotência, snapshots ou checkpoints em execução real;
- migração V1→V2, preservação de dados em lote, rollback ou rollout;
- encerramento do achado F-01.

Nenhuma semântica normativa foi alterada. Os schemas Record/Event V0.3 permanecem intactos. Lucidity V1 permanece preservada.

## 8. Conclusão e próximo gate

**Etapa 1 concluída para validação formal e fixtures do contrato V2.** A suíte V2 está verde no GitHub Actions.

A divergência observada na suíte legada V1 permanece registrada como pendência separada e não foi corrigida nesta etapa.

A Etapa 2 (tipos e validação Record/Event no núcleo) continua planejada e **não está autorizada**. Exige nova proposta e autorização explícita. Etapas 3–5 também permanecem não autorizadas.
