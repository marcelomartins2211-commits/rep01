import styles from './page.module.css';
import Hero from '@/components/Hero';
import TrustSection from '@/components/TrustSection';
import LeadForm from '@/components/LeadForm';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.backgroundDetails}></div>

      <div className={styles.content}>
        <Hero />
        <section className={styles.formSection}>
          <LeadForm />
        </section>

        <TrustSection />

        <section className={styles.formSection}>
          <div className={styles.secondFormHeader}>
            <h3>Não perca essa chance!</h3>
            <p>Pague com Pix ou Cartão de Crédito</p>
          </div>
          <LeadForm />
        </section>
      </div>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Loterica Mega. Todos os direitos reservados.</p>
        <p className={styles.legal}>
          Os bolões são realizados oficialmente na casa lotérica credenciada.
        </p>
      </footer>
    </main>
  );
}
