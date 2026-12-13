import { useMemo, useState } from 'react';
import NumberField from './components/NumberField';
import ResultSummary from './components/ResultSummary';
import TenureToggle from './components/TenureToggle';
import { calculateEmi } from './logic/calculateEmi';
import { parseValidValues, validateValues } from './logic/validate';
import type { CalculatorValues, FieldName, TenureUnit } from './types';
import styles from './EmiCalculator.module.css';

const EMPTY_VALUES: CalculatorValues = { amount: '', rate: '', tenure: '' };

export default function EmiCalculator() {
  const [values, setValues] = useState<CalculatorValues>(EMPTY_VALUES);
  const [unit, setUnit] = useState<TenureUnit>('months');
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const errors = useMemo(() => validateValues(values, unit), [values, unit]);
  const parsed = useMemo(() => parseValidValues(values, unit), [values, unit]);
  const result = parsed ? calculateEmi(parsed.amount, parsed.rate, parsed.months) : null;

  const updateField = (field: FieldName, value: string) => setValues((current) => ({ ...current, [field]: value }));
  const markTouched = (field: FieldName) => setTouched((current) => ({ ...current, [field]: true }));
  const reset = () => { setValues(EMPTY_VALUES); setUnit('months'); setTouched({}); };

  return <main className={styles.page}>
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brandMark} aria-hidden="true">₹</div>
        <div><p className={styles.kicker}>PLAN WITH CONFIDENCE</p><h1>Loan EMI Calculator</h1><p className={styles.subtitle}>See what your monthly payments could look like.</p></div>
      </header>
      <div className={styles.card}>
        <form className={styles.form} onSubmit={(event) => event.preventDefault()} noValidate>
          <div className={styles.formHeading}><div><h2>Loan details</h2><p>Enter a few details to get your estimate.</p></div><button type="button" className={styles.reset} onClick={reset}>Reset</button></div>
          <NumberField id="amount" label="Loan amount" value={values.amount} unit="₹" error={touched.amount ? errors.amount : undefined} onChange={(value) => updateField('amount', value)} onBlur={() => markTouched('amount')} />
          <NumberField id="rate" label="Annual interest rate" value={values.rate} unit="% p.a." error={touched.rate ? errors.rate : undefined} onChange={(value) => updateField('rate', value)} onBlur={() => markTouched('rate')} />
          <div className={styles.tenureHeading}><span className={styles.tenureLabel}>Loan tenure</span><TenureToggle value={unit} onChange={setUnit} /></div>
          <NumberField id="tenure" label="Loan tenure" value={values.tenure} unit={unit === 'months' ? 'months' : 'years'} inputMode="numeric" error={touched.tenure ? errors.tenure : undefined} onChange={(value) => updateField('tenure', value)} onBlur={() => markTouched('tenure')} />
        </form>
        <ResultSummary result={result} />
      </div>
      <p className={styles.footer}>A simple estimate to help you plan your next step.</p>
    </div>
  </main>;
}
