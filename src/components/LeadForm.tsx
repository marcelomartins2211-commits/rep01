'use client'

import { useActionState } from 'react';
import { submitLead } from '@/app/actions';
import styles from './LeadForm.module.css';

const initialState = {
    success: false,
    message: '',
}

export default function LeadForm() {
    const [state, formAction, isPending] = useActionState(submitLead, initialState);

    if (state.success) {
        return (
            <div className={styles.successCard}>
                <div className={styles.successIcon}>🎉</div>
                <h3>Cadastro Recebido!</h3>
                <p>{state.message}</p>

            </div>
        )
    }

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h2>Entre no Bolão</h2>
                <p>Receba as ofertas exclusivas no seu WhatsApp</p>
            </div>

            <form action={formAction} className={styles.form}>
                <div className={styles.inputGroup}>
                    <label htmlFor="name">Nome Completo</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="Ex: João da Silva"
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="phone">Telefone (WhatsApp)</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="(00) 00000-0000"
                        className={styles.input}
                    />
                </div>

                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="whatsapp"
                        name="whatsapp"
                        defaultChecked
                        className={styles.checkbox}
                    />
                    <label htmlFor="whatsapp">
                        Tenho interesse em entrar no grupo VIP de bolões
                    </label>
                </div>

                {state.message && !state.success && (
                    <div className={styles.error}>{state.message}</div>
                )}

                <button type="submit" disabled={isPending} className={styles.submitButton}>
                    {isPending ? 'Enviando...' : 'Quero Participar!'}
                </button>
            </form>
        </div>
    );
}
