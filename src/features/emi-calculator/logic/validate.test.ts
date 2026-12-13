import { describe, expect, it } from 'vitest';
import { parseValidValues, validateField } from './validate';

describe('validateField', () => {
  it.each([
    ['', 'Enter a loan amount.'], ['abc', 'Enter a loan amount.'], ['-1', 'Please enter a positive number.'], ['999', 'Minimum loan amount is ₹1,000.'], ['100000001', 'Maximum loan amount is ₹10 crore.'],
  ])('rejects amount %s', (value, message) => expect(validateField('amount', value, 'months')).toBe(message));

  it('rejects decimal tenure and accepts allowed limits', () => {
    expect(validateField('tenure', '1.5', 'months')).toBe('Tenure must be a whole number.');
    expect(validateField('tenure', '1', 'months')).toBeUndefined();
    expect(validateField('tenure', '30', 'years')).toBeUndefined();
  });

  it('parses valid year tenure to months', () => {
    expect(parseValidValues({ amount: '120000', rate: '0', tenure: '1' }, 'years')).toEqual({ amount: 120000, rate: 0, months: 12 });
  });
});
