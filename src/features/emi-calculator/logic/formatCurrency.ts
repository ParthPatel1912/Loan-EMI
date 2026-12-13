const currencyFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatCurrency(value: number): string {
  return Number.isFinite(value) ? currencyFormatter.format(value) : '—';
}
