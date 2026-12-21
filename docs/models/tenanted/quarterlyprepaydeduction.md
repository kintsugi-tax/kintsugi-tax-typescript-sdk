# QuarterlyPrepayDeduction

One monthly prepayment netted against a quarterly reconciliation filing.

## Example Usage

```typescript
import { QuarterlyPrepayDeduction } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: QuarterlyPrepayDeduction = {
  label: "April prepayment",
  amount: "10.00",
  filingId: "<id>",
};
```

## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 | Example                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `label`                                                     | *string*                                                    | :heavy_check_mark:                                          | Human-readable label, e.g. 'April prepayment'.              | April prepayment                                            |
| `amount`                                                    | *string*                                                    | :heavy_check_mark:                                          | Prepayment tax liability subtracted from the quarter total. | 10.00                                                       |
| `filingId`                                                  | *string*                                                    | :heavy_check_mark:                                          | Identifier of the monthly prepayment filing.                |                                                             |