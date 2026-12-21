# QuarterlyPrepayBalance

Display-only balance-due breakdown for a CA Quarterly Prepayment reconciliation.

## Example Usage

```typescript
import { QuarterlyPrepayBalance } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: QuarterlyPrepayBalance = {
  grossTaxLiability: "10.00",
  balanceDue: "10.00",
  prepaymentDeductions: [
    {
      label: "April prepayment",
      amount: "10.00",
      filingId: "<id>",
    },
  ],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              | Example                                                                                  |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `grossTaxLiability`                                                                      | *string*                                                                                 | :heavy_check_mark:                                                                       | The filing's stored full-quarter total tax liability.                                    | 10.00                                                                                    |
| `balanceDue`                                                                             | *string*                                                                                 | :heavy_check_mark:                                                                       | grossTaxLiability minus the sum of prepayment deductions.                                | 10.00                                                                                    |
| `prepaymentDeductions`                                                                   | [tenanted.QuarterlyPrepayDeduction](../../models/tenanted/quarterlyprepaydeduction.md)[] | :heavy_minus_sign:                                                                       | The monthly prepayments netted out, ordered by period.                                   |                                                                                          |