# Décima oitava rodada — revalidação da fronteira modular no CODEX

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`, branch `main`.
- **Escopo:** Product Brief, First Journey, contrato de catálogo, design de admissão, preflight, matriz de capacidades, Portal, catálogo vazio, tipos/validação/admission e arquivos de autoridade/hierarquia.
- **Limite:** inspeção estática dos caminhos selecionados; não é leitura integral dos 2.674 blobs do repositório.

## 1. Documentos históricos de exclusão

Os quatro arquivos anteriormente classificados como exclusão explícita — boundary bíblico, auditoria de fonte bíblica para Practice, prontidão de conteúdo bíblico e revisão do pacote TE/TD/FE — não aparecem na árvore atual. Sua ausência não deve ser confundida com inexistência histórica; as alterações anteriores e a reavaliação estão registradas nos relatórios do CODEX.

A reavaliação atualizada e os contratos ativos dizem expressamente que a antiga exclusão total foi superada pela DEC-2026-12-21-007. A fonte Bíblia HNK-MAV permanece independente e somente leitura para CODEX.

## 2. Contrato e admissão — estado atual

O contrato genérico do catálogo e o design de admissão permitem fontes externas modulares, inclusive Bíblia HNK-MAV, desde que preservem:
- repositório, caminho, commit e blob SHA;
- content_id, versão, tipo, status editorial e evidência de aprovação;
- direitos explícitos para cada uso;
- linhagem quando o artefato CODEX deriva de fonte externa;
- verificação de runtime, cobertura de renderer e revisão de segurança/privacidade.

A admissão é fail-closed:
- LISTED: metadados estruturais válidos;
- PREVIEWABLE: fonte imutável e direito explícito de prévia;
- EXECUTABLE: aprovação, direitos de execução, proveniência visível, runtime, renderers e segurança verificados.

O catálogo não copia nem aprova automaticamente fonte referenciada e não transfere autoridade editorial.

## 3. Product Brief e First Journey

Os dois documentos continuam Draft para revisão de produto. O Product Brief lista “Espiritualidade cristã” entre os domínios previstos, mas não define módulo de estudo bíblico HNK-MAV nem incorpora textos/estudos TE/TD/FE. A First Journey preserva separação de fontes e tradições, mas também não descreve fluxo bíblico específico.

Não há contradição com a DEC-007: integração modular está permitida, mas o caminho de produto ainda não foi especificado. Não inserir automaticamente um domínio bíblico antes das decisões de schema (Tarefa 4) e produto/Portal (Tarefa 8).

## 4. Divergência entre produto planejado e implementação do Portal

O Product Brief enumera seis domínios previstos, incluindo Espiritualidade cristã. A rota `apps/web/app/practice/page.tsx` implementa cinco domínios e não inclui um domínio cristão/bíblico. O tipo `PracticeDomain` e o validador também aceitam apenas cinco domínios:
- KARDECIST_STUDY;
- REFLECTION;
- INTELLECTUAL_DEVELOPMENT;
- PROFESSIONAL_DEVELOPMENT;
- HNK_CREATION.

Isso é uma lacuna entre draft de produto e implementação, não evidência de exclusão normativa. O Product Brief é Draft e a escolha final do caminho bíblico pertence à Tarefa 8; a mudança de schema pertence à Tarefa 4.

## 5. Catálogo e Portal — evidência de conteúdo atual

`apps/web/app/practice/catalog-data.ts` mantém `catalogRecords: unknown[] = []`. A interface lista apenas metadados estruturalmente válidos e afirma que nenhuma prática está disponível para execução. Não há registro de conteúdo bíblico HNK-MAV listado, previewable ou executable.

A matriz de capacidades confirma que /practice é shell de apresentação/catálogo, não jornada completa executável. Nenhuma alegação de execução, offline, persistência genérica IndexedDB ou release deve ser derivada apenas da existência do shell.

## 6. Salvaguardas do código

- Schema atual 3.0.0 não tem domínio bíblico nem relação formal TE/TD/FE; isso é lacuna conhecida e versionável, não bug oculto.
- `study_models` legado foi removido da lista de campos aceitos e há teste para rejeitá-lo.
- Tipos e validação mantêm referências imutáveis, direitos e rejeição de payload privado.
- A admissão exige direitos distintos para preview e execute, aprovação da fonte, runtime imutável, renderer e segurança.
- Não criar segundo runtime; reutilizar QuestRuntime.
- Não introduzir progresso espiritual, XP, rank ou seals sem autorização.
- A Bíblia HNK-MAV não deve ser escrita pelo CODEX.

## 7. Autoridade e hierarquia

O mapa de autoridade declara explicitamente que a integração transversal do CODEX não substitui a autoridade editorial da Bíblia HNK-MAV sobre seu texto bíblico. O princípio de não duplicação favorece contratos, referências e proveniência em vez de cópias integrais de árvores mantidas por outro repositório. A hierarquia do sistema preserva identidades distintas entre CODEX, HNK-KODE e HNK-VERSE.

## 8. Decisões e encaminhamento

1. Manter Product Brief e First Journey como drafts até decisão de produto.
2. Não acrescentar domínio bíblico no Portal ou schema nesta tarefa.
3. Na Tarefa 4, avaliar schema versionado para fonte bíblica e relação TE/TD/FE/FE-NA, com migração e testes.
4. Na Tarefa 8, decidir a experiência: caminho bíblico separado ou parte de Espiritualidade cristã, e como apresentar texto, estudo e aplicação.
5. Até lá, manter catálogo sem registros bíblicos; não copiar texto/estudos sem direitos documentados.
6. Preservar read-only no repositório-fonte.

## 9. Conclusão

A revalidação dos principais contratos, código e documentos de produto confirma que a antiga exclusão total foi substituída por integração modular governada. Não há conteúdo bíblico HNK-MAV atualmente no catálogo/Portal; isso é estado atual e decisão de produto pendente, não veto à integração. O caminho de domínio e schema permanece reservado às Tarefas 4 e 8.

Esta revisão é estática e dirigida aos arquivos listados; a varredura integral de conteúdo do repositório CODEX continua pendente. Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
