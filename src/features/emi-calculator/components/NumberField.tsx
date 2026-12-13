import type { ChangeEvent } from 'react';
import styles from './NumberField.module.css';

type NumberFieldProps = {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  inputMode?: 'decimal' | 'numeric';
  onChange: (value: string) => void;
  onBlur: () => void;
};

export default function NumberField({ id, label, value, unit, error, inputMode = 'decimal', onChange, onBlur }: NumberFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.currentTarget.value);
  const errorId = `${id}-error`;
  return <div className={styles.field}>
    <label className={id === 'tenure' ? styles.visuallyHidden : styles.label} htmlFor={id}>{label}</label>
    <div className={`${styles.control} ${error ? styles.invalid : ''}`}>
      {id === 'amount' && <span className={styles.prefix} aria-hidden="true">₹</span>}
      <input id={id} className={styles.input} type="text" inputMode={inputMode} value={value} onChange={handleChange} onBlur={onBlur} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} autoComplete="off" />
      {id !== 'amount' && <span className={styles.unit}>{unit}</span>}
    </div>
    {error && <p className={styles.error} id={errorId}>{error}</p>}
  </div>;
}
