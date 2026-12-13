import type { CalculatorValues, FieldName, TenureUnit } from '../types';

export const LIMITS = { amount: { min: 1_000, max: 100_000_000 }, rate: { min: 0, max: 50 }, tenureMonths: { min: 1, max: 360 }, tenureYears: { min: 1, max: 30 } } as const;
export type ValidationErrors = Partial<Record<FieldName, string>>;

function parseRequiredNumber(value: string): number | null {
  if (value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateField(field: FieldName, value: string, unit: TenureUnit): string | undefined {
  const number = parseRequiredNumber(value);
  if (number === null) return field === 'amount' ? 'Enter a loan amount.' : field === 'rate' ? 'Enter an interest rate.' : 'Enter a tenure.';
  if (number < 0) return 'Please enter a positive number.';
  if (field === 'amount') {
    if (number < LIMITS.amount.min) return 'Minimum loan amount is ₹1,000.';
    if (number > LIMITS.amount.max) return 'Maximum loan amount is ₹10 crore.';
  }
  if (field === 'rate' && number > LIMITS.rate.max) return 'Interest rate must be 50% or less.';
  if (field === 'tenure') {
    if (!Number.isInteger(number)) return 'Tenure must be a whole number.';
    const limits = unit === 'months' ? LIMITS.tenureMonths : LIMITS.tenureYears;
    if (number < limits.min || number > limits.max) return unit === 'months' ? 'Enter 1 to 360 months.' : 'Enter 1 to 30 years.';
  }
  return undefined;
}

export function validateValues(values: CalculatorValues, unit: TenureUnit): ValidationErrors {
  const errors: ValidationErrors = {};
  (['amount', 'rate', 'tenure'] as const).forEach((field) => {
    const error = validateField(field, values[field], unit);
    if (error) errors[field] = error;
  });
  return errors;
}

export function parseValidValues(values: CalculatorValues, unit: TenureUnit): { amount: number; rate: number; months: number } | null {
  if (Object.keys(validateValues(values, unit)).length > 0) return null;
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);
  return { amount, rate, months: unit === 'years' ? tenure * 12 : tenure };
}
