export type TenureUnit = 'months' | 'years';
export type CalculatorValues = { amount: string; rate: string; tenure: string };
export type EmiResult = { emi: number; totalInterest: number; totalPayment: number };
export type FieldName = keyof CalculatorValues;
