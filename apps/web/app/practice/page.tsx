import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "HNK Practice | CODEX HNK",
  description: "Portal de práticas pessoais do HNK, com duração flexível e respeito à privacidade.",
};

const domains = [
  {
    title: "Espiritualidade e Bíblia",
    description: "Práticas cristãs centradas em Jesus, leitura das Escrituras e estudo bíblico com fontes identificadas.",
  },
  {
    title: "Estudo e desenvolvimento",
    description: "Aprendizagem intelectual, reflexão, autoconhecimento e desenvolvimento profissional.",
  },
  {
    title: "Criação HNK",
    description: "Espaço futuro para criação, pesquisa e desenvolvimento dos elementos e projetos do HNK.",
  },
];

export default function PracticePortalPage() {
  return (
    <main className={styles.page}>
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
            <p className={styles.kicker}>CATÁLOGO DE PRÁTICAS</p>
            <h2 id="catalog-title">Escolha seu caminho.</h2>
          </div>
          <p>
            Estas são as áreas previstas para o Portal. As práticas só serão
            publicadas quando conteúdo, fontes, permissões e funcionamento
            estiverem validados.
          </p>
        </div>

        <div className={styles.domainGrid}>
          {domains.map((domain, index) => (
            <article className={styles.domainCard} key={domain.title}>
              <span className={styles.domainIndex}>{String(index + 1).padStart(2, "0")}</span>
              <h3>{domain.title}</h3>
              <p>{domain.description}</p>
              <span className={styles.status}>CATÁLOGO EM PREPARAÇÃO</span>
            </article>
          ))}
        </div>

        <div className={styles.notice} role="status">
          <span className={styles.noticeMark} aria-hidden="true">i</span>
          <p>
            <strong>Primeira etapa em construção.</strong> Nenhuma prática está
            disponível para execução nesta versão. O catálogo será preenchido
            somente com materiais aprovados; nenhum texto bíblico ou conteúdo
            espiritual será criado automaticamente para preencher esta tela.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>HNK PRACTICE · V0</span>
        <span>O seu ritmo importa.</span>
      </footer>
    </main>
  );
}
