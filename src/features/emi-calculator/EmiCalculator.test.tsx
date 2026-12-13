import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import EmiCalculator from './EmiCalculator';

describe('EmiCalculator', () => {
  it('updates results for valid input and resets to placeholders', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);
    await user.type(screen.getByLabelText('Loan amount'), '100000');
    await user.type(screen.getByLabelText('Annual interest rate'), '12');
    await user.type(screen.getByLabelText('Loan tenure'), '12');
    expect(screen.getByText('₹8,884.88')).toBeInTheDocument();
    expect(screen.getByText('₹6,618.55')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByRole('region', { name: 'Loan repayment summary' }).textContent?.match(/—/g)).toHaveLength(3);
  });

  it('shows a touched field error and withholds results when inputs are invalid', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);
    const amount = screen.getByLabelText('Loan amount');
    await user.type(amount, '999');
    await user.tab();
    expect(screen.getByText('Minimum loan amount is ₹1,000.')).toBeInTheDocument();
    expect(amount).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('region', { name: 'Loan repayment summary' }).textContent?.match(/—/g)).toHaveLength(3);
  });
});
