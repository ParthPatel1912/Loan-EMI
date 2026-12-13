import type { EmiResult } from '../types';
import { formatCurrency } from '../logic/formatCurrency';
import styles from './ResultSummary.module.css';

type ResultSummaryProps = { result: EmiResult | null };

export default function ResultSummary({ result }: ResultSummaryProps) {
  return <section className={styles.summary} aria-label="Loan repayment summary" aria-live="polite" aria-atomic="true">
    <p className={styles.eyebrow}>YOUR MONTHLY PAYMENT</p>
    <p className={styles.emi}>{result ? formatCurrency(result.emi) : '—'}</p>
    <div className={styles.divider} />
    <div className={styles.row}><span>Total interest</span><strong>{result ? formatCurrency(result.totalInterest) : '—'}</strong></div>
    <div className={styles.row}><span>Total payment</span><strong>{result ? formatCurrency(result.totalPayment) : '—'}</strong></div>
    <p className={styles.note}>Your actual payment may vary slightly based on lender terms.</p>
  </section>;
}
