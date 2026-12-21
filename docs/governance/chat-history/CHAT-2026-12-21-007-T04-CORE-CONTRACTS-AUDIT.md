# CHAT-2026-12-21-007 — Tarefa 04: auditoria do núcleo canônico e dos contratos

- **Data:** 2026-12-21
- **Projeto:** CODEX-HNK
- **Aprovação:** AS explícito recebido para iniciar T04
- **Estado:** EM EXECUÇÃO — auditoria documental concluída; estabilização bloqueada por decisão sobre Lucidity V1
- **Branch:** `main`

## 1. Determinação

O proprietário aprovou a Tarefa 04 do roadmap: auditar e estabilizar o núcleo canônico e os contratos, incluindo schemas, registries, proveniência, evidências, Canon Resolver, Lucidity e separação entre fonte, hipótese, evidência, decisão humana e cânone.

## 2. Auditoria executada

Foi consultada a árvore recursiva do branch principal (3.291 entradas), com seleção de 92 arquivos diretamente relacionados ao núcleo de contratos e integridade. Foram lidos documentos de arquitetura, schemas, registries, implementação, tipos, APIs, testes e auditorias anteriores.

Verificações estruturais calculadas sobre JSON do branch:
- registry da biblioteca: 26/26 registros, IDs únicos, todos explicitamente `CONTENT_AUDIT_PENDING`;
- registry de fontes internas: 7 registros, IDs únicos; status VERIFIED sem snapshot commit/ref/data suficiente;
- matriz HNK 7×7: 49 domínios, sem IDs duplicados;
- Canon Research 001: 22 itens e 22 decisões Human Gate correspondentes;
- Knowledge Graph gerado: 85 nós e 28 arestas; endpoints, relações, estados e campos de proveniência presentes na amostra examinada.

Essas verificações são leitura/comparação estática; não são execução dos scripts CI.

## 3. Achado bloqueador

**F-01 — Divergência entre JSON Schema Lucidity V1 e runtime V1.**

O schema exige `id`, `kind`, `statement`, `status`, `provenance`, `epistemic` e `audit`. O runtime emite `schemaVersion`, `subjectId`, `subjectType`, `state`, `axes` e referências específicas, sem emitir campos obrigatórios do schema. Os testes existentes validam o runtime isoladamente e não testam conformidade com o schema.

A divergência impede declarar o contrato Lucidity V1 estabilizado. É necessária decisão do proprietário sobre qual modelo é normativo e se a correção deve introduzir V2 ou substituir formalmente o schema V1, preservando histórico.

## 4. Outros achados

- F-02: schemas de hierarquia/interoperabilidade permissivos em objetos internos e sem condicionais de autoridade/ciclo de vida suficientes.
- F-03: proveniência de fontes internas não registra commit/ref/caminho/data de verificação.
- F-04: inventário de 26 fontes permanece corretamente em estado de metadados pendentes, não conteúdo auditado.
- F-05: não foi identificada suíte de testes dedicada para Canon Contract.
- F-06: respostas de APIs de decisões/cânone expõem validação de forma inconsistente.
- F-07: tipos públicos do Canon Contract enfraquecem enums com `| string`.

Detalhamento e remediações propostas em `docs/audits/T04_CORE_CANON_AND_CONTRACTS_AUDIT_2026-12-21.md`.

## 5. Controles positivos

Evidence Ledger, Evidence Synthesis, Claim Dossier e Evidence Review Gate preservam limites claros: cobertura não é verdade; revisão humana não é prova; máquina não decide promoção canônica. Canon Resolver vincula fonte, SHA, blocos e hashes. ADR-004 separa ontologia declarada de HNK e escopo observável da instrumentação de software. As rotas privadas inspecionadas exigem habilitação explícita e Bearer token, e usam `private, no-store`.

## 6. Limites

Não foram executados `pnpm test`, `pnpm typecheck`, `pnpm build`, `pnpm check`, testes de Supabase live, E2E ou deploy. Não houve escrita em HNK-KODE ou Bíblia HNK-MAV. Nenhum cânone ou fundamento ontológico foi alterado.

## 7. Estado e próxima decisão

A auditoria documental foi concluída, mas T04 permanece EM EXECUÇÃO porque a estabilização do contrato crítico Lucidity depende de decisão expressa. Não escolheremos por inferência entre os dois modelos incompatíveis nem faremos migração incompatível sem autorização.

A T04 só será encerrada após:
1. decisão sobre F-01;
2. remediação versionada;
3. testes de conformidade schema/runtime;
4. classificação dos demais achados como corrigidos, aceitos, adiados ou pendentes;
5. atualização do roadmap e dos registros centrais.
