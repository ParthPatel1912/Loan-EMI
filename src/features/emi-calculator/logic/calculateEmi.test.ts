import { describe, expect, it } from 'vitest';
import { calculateEmi } from './calculateEmi';

describe('calculateEmi', () => {
  it('calculates an interest bearing loan without rounding internally', () => {
    const result = calculateEmi(100_000, 12, 12);
    expect(result.emi).toBeCloseTo(8884.87886783417, 8);
    expect(result.totalInterest).toBeCloseTo(6618.546414010, 6);
  });

  it('handles a zero interest loan', () => {
    expect(calculateEmi(120_000, 0, 12)).toEqual({ emi: 10_000, totalPayment: 120_000, totalInterest: 0 });
  });

  it('treats one year as twelve months', () => {
    expect(calculateEmi(100_000, 12, 12)).toEqual(calculateEmi(100_000, 12, 1 * 12));
  });
});
