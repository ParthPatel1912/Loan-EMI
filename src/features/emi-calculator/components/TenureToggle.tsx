import type { TenureUnit } from '../types';
import styles from './TenureToggle.module.css';

type TenureToggleProps = { value: TenureUnit; onChange: (value: TenureUnit) => void };

export default function TenureToggle({ value, onChange }: TenureToggleProps) {
  return <div className={styles.toggle} role="group" aria-label="Tenure unit">
    <button type="button" className={value === 'months' ? styles.active : ''} aria-pressed={value === 'months'} onClick={() => onChange('months')}>Months</button>
    <button type="button" className={value === 'years' ? styles.active : ''} aria-pressed={value === 'years'} onClick={() => onChange('years')}>Years</button>
  </div>;
}
