# VatReturnSummary

Totals across the whole VAT return.

## Example Usage

```typescript
import { VatReturnSummary } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: VatReturnSummary = {
  totalOutputVat: "10.00",
  totalInputVat: "10.00",
  netVatPayable: "10.00",
  totalSalesExVat: "10.00",
  totalPurchasesExVat: "10.00",
};
```

## Fields

| Field                                                 | Type                                                  | Required                                              | Description                                           | Example                                               |
| ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| `totalOutputVat`                                      | *string*                                              | :heavy_check_mark:                                    | VAT charged on sales.                                 | 10.00                                                 |
| `totalInputVat`                                       | *string*                                              | :heavy_check_mark:                                    | VAT recoverable on purchases.                         | 10.00                                                 |
| `netVatPayable`                                       | *string*                                              | :heavy_check_mark:                                    | Output VAT minus input VAT. Negative is a refund due. | 10.00                                                 |
| `totalSalesExVat`                                     | *string*                                              | :heavy_check_mark:                                    | Sales excluding VAT.                                  | 10.00                                                 |
| `totalPurchasesExVat`                                 | *string*                                              | :heavy_check_mark:                                    | Purchases excluding VAT.                              | 10.00                                                 |