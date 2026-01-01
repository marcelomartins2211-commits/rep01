import styles from './TrustSection.module.css';

export default function TrustSection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <span className={styles.icon}>🤝</span>
                    </div>
                    <h2 className={styles.title}>Por que escolher a Mega Prêmio?</h2>
                    <p className={styles.text}>
                        Nossa missão é oferecer a você a melhor experiência em loterias.
                        Com um <strong>atendimento humanizado</strong> e <strong>suporte ágil</strong>,
                        garantimos que todas as suas dúvidas sejam resolvidas na hora.
                    </p>
                    <ul className={styles.list}>
                        <li>
                            <span className={styles.check}>✓</span>
                            <strong>Transparência Total:</strong> Todos os jogos são oficiais e comprovados.
                        </li>
                        <li>
                            <span className={styles.check}>✓</span>
                            <strong>Segurança:</strong> Seus dados e prêmios estão protegidos.
                        </li>
                        <li>
                            <span className={styles.check}>✓</span>
                            <strong>Agilidade:</strong> Pagamento de prêmios rápido e sem burocracia.
                        </li>
                    </ul>
                    <p className={styles.finalText}>
                        Junte-se a milhares de clientes satisfeitos e aumente suas chances de ganhar!
                    </p>
                </div>
            </div>
        </section>
    );
}
