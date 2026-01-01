import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.logos}>
                    <div className={styles.logoWrapper}>
                        <Image
                            src="/logo-mega-premio.png"
                            alt="Mega Prêmio Loterias"
                            width={200}
                            height={80}
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.logoWrapper}>
                        <Image
                            src="/logo-caixa-novo.png"
                            alt="Loterias CAIXA"
                            width={240}
                            height={95}
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </div>

                <h1 className={styles.title}>
                    Confiança e Tradição em <span className={styles.highlight}>Bolões Oficiais</span>
                </h1>

                <p className={styles.subtitle}>
                    A <strong>Mega Prêmio Loterias</strong> é uma lotérica oficial, licenciada pela
                    Caixa Econômica Federal. Há mais de <strong>10 anos</strong> transformando vidas
                    com bolões premiados e atendimento de excelência.
                </p>

                <div className={styles.badges}>
                    <div className={styles.badge}>
                        <span className={styles.check}>✓</span> Licenciada Oficial
                    </div>
                    <div className={styles.badge}>
                        <span className={styles.check}>✓</span> +10 Anos de Mercado
                    </div>
                    <div className={styles.badge}>
                        <span className={styles.check}>✓</span> Pagamento Garantido
                    </div>
                </div>
            </div>
        </section>
    );
}
