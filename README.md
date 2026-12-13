# Loan EMI Calculator

A small, responsive React and TypeScript calculator for estimating monthly loan payments. Results update as you type and use Indian currency formatting.

## Setup

```sh
npm install
npm run dev
```

Use `npm test`, `npm run lint`, and `npm run build` to check the project.

## Structure

`src/features/emi-calculator/` contains the reusable calculator, its fields, tenure toggle, result summary, pure calculation and validation logic, and CSS Modules. `src/App.tsx` mounts the feature; `src/main.tsx` starts React.

## Formula and assumptions

For principal `P`, monthly rate `r = annual rate / 12 / 100`, and term `n` months:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

At zero interest, `EMI = P / n`. Total payment is `EMI × n`; total interest is total payment minus principal. Values are not rounded in the calculation; display uses two decimals and `en-IN`. Years are converted to twelve months each. Estimates do not account for lender fees or rate changes.

Amount must be ₹1,000–₹10,00,00,000, interest 0–50% (decimals allowed), and tenure a whole number from 1–360 months or 1–30 years. Inputs remain strings until parsed by validation. Empty, non-numeric, and negative values are rejected. Errors appear after a field is touched; invalid forms show placeholders.

## Requirements map

| Requirement | Implementation | Test |
| --- | --- | --- |
| FR-1 Inputs | `EmiCalculator.tsx`, `NumberField.tsx`, `TenureToggle.tsx` | `EmiCalculator.test.tsx` |
| FR-2 Outputs | `ResultSummary.tsx`, `calculateEmi.ts`, `formatCurrency.ts` | `calculateEmi.test.ts` |
| FR-3 Live updates | `EmiCalculator.tsx` | `EmiCalculator.test.tsx` |
| FR-4 Reset | `EmiCalculator.tsx` | `EmiCalculator.test.tsx` |
