import Link from "next/link";
import styles from "./page.module.css";
import { practiceCatalogSnapshot } from "./catalog-data";

export const metadata = {
  title: "HNK Practice | CODEX HNK",
  description: "Portal de práticas pessoais do HNK, com duração flexível e respeito à privacidade.",
};

const domains = [
  {
    id: "BIBLICAL_CHRISTIAN",
    title: "Bíblia e espiritualidade cristã",
    description: "Práticas fundamentadas nas Escrituras e nos materiais aprovados da Bíblia HNK-MAV.",
  },
  {
    id: "KARDECIST_STUDY",
    title: "Estudo kardecista",
    description: "Área de estudo com fontes próprias, identidade doutrinária distinta e sem fusão automática com o conteúdo cristão.",
  },
  {
    id: "REFLECTION",
    title: "Reflexão",
    description: "Espaço de reflexão pessoal, respeitando privacidade e os limites de persistência aprovados.",
  },
  {
    id: "INTELLECTUAL_DEVELOPMENT",
    title: "Desenvolvimento intelectual",
    description: "Aprendizagem, pesquisa, leitura crítica e desenvolvimento do conhecimento.",
  },
  {
    id: "PROFESSIONAL_DEVELOPMENT",
    title: "Desenvolvimento profissional",
    description: "Aprendizagem e práticas voltadas a competências e desenvolvimento profissional.",
  },
  {
    id: "HNK_CREATION",
    title: "Criação HNK",
    description: "Espaço para pesquisa, criação e desenvolvimento dos projetos e elementos do HNK.",
  },
] as const;

export default function PracticePortalPage() {
  const listedEntries = practiceCatalogSnapshot.entries;
  const validationIssueCount = practiceCatalogSnapshot.errors.length;

  return (
    <div className={styles.page}>
      <div className={styles.eyebrow}>CODEX HNK · PORTAL DE PRÁTICAS</div>
      <section className={styles.hero} aria-labelledby="practice-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>PRESENÇA · APRENDIZAGEM · CRIAÇÃO</p>
          <h1 id="practice-title">HNK <em>Practice</em></h1>
          <p className={styles.lead}>
            Um espaço para transformar intenção em prática, no seu ritmo.
            Você escolhe por onde começar, quanto tempo deseja dedicar e quando
            precisa pausar.
          </p>
          <p className={styles.promise}>
            Sem duração obrigatória. Sem sequência imposta. Sem penalidade por pausar.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/">Voltar ao Portal CODEX</Link>
            <Link className={styles.secondary} href="/day-001">Conhecer a Jornada CODEX</Link>
          </div>
        </div>
        <div className={styles.seal} aria-hidden="true">
          <span>H</span><span>N</span><span>K</span>
        </div>
      </section>

      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>CATÁLOGO VERSIONADO · V1</p>
            <h2 id="catalog-title">Escolha seu caminho.</h2>
          </div>
          <p>
            O Portal está conectado ao contrato oficial do Catálogo HNK Practice.
            Nesta etapa, são exibidos somente metadados de registros estruturalmente
            válidos. Prévia e execução exigem verificações independentes de fonte,
            aprovação, direitos, segurança e renderização.
          </p>
        </div>

        <div className={styles.notice} role="status" aria-live="polite">
          <span className={styles.noticeMark} aria-hidden="true">i</span>
          <p>
            <strong>{listedEntries.length} práticas listadas.</strong>{" "}
            {validationIssueCount === 0
              ? "Nenhum registro inválido foi recebido pelo carregador do catálogo."
              : `${validationIssueCount} registro(s) inválido(s) foram ocultados e aguardam correção.`}
            {" "}A listagem não libera texto-fonte, prévia ou execução.
          </p>
        </div>

        <div className={styles.domainGrid}>
          {domains.map((domain, index) => {
            const entries = listedEntries.filter((entry) => entry.domain === domain.id);
            return (
              <article className={styles.domainCard} key={domain.id}>
                <span className={styles.domainIndex}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
                <span className={styles.status}>
                  {entries.length === 0
                    ? "SEM ENTRADAS LISTADAS"
                    : `${entries.length} ENTRADA(S) · SOMENTE METADADOS`}
                </span>
                {entries.map((entry) => (
                  <div className={styles.catalogEntry} key={entry.practice_id}>
                    <h4>{entry.title}</h4>
                    <p>{entry.summary}</p>
                    <span className={styles.status}>ADMISSÃO E PRÉVIA NÃO LIBERADAS</span>
                  </div>
                ))}
              </article>
            );
          })}
        </div>

        <div className={styles.notice} role="note">
          <span className={styles.noticeMark} aria-hidden="true">i</span>
          <p>
            <strong>Execução protegida.</strong> Nenhuma prática está disponível
            para execução nesta versão. Conteúdos bíblicos dependem da fonte
            aprovada HNK-MAV e de seus três modelos de estudo. O estudo kardecista
            permanece em domínio separado. Nenhum texto será criado automaticamente
            para preencher o catálogo.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>HNK PRACTICE · CATALOG V1</span>
        <span>O seu ritmo importa.</span>
      </footer>
    </div>
  );
}
