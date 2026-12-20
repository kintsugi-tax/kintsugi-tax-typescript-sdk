# FilingSalesBreakdown

The `expand=salesBreakdown` bucket: the filing period's sales composition.

## Example Usage

```typescript
import { FilingSalesBreakdown } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FilingSalesBreakdown = {
  totalTaxableSales: "10.00",
  exemptSales: "10.00",
  marketplaceTransactionCount: 77086,
  creditsUtilized: "10.00",
  deferredTransactionCount: 937645,
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                | Example                                                                                    |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `totalTaxableSales`                                                                        | *string*                                                                                   | :heavy_check_mark:                                                                         | Taxable sales in the period; 0 for a use-tax-only filing.                                  | 10.00                                                                                      |
| `exemptSales`                                                                              | *string*                                                                                   | :heavy_check_mark:                                                                         | Exempt sales in the period (gross sales minus taxable sales); 0 for a use-tax-only filing. | 10.00                                                                                      |
| `marketplaceTransactionCount`                                                              | *number*                                                                                   | :heavy_check_mark:                                                                         | Number of marketplace-facilitated transactions in the period.                              |                                                                                            |
| `creditsUtilized`                                                                          | *string*                                                                                   | :heavy_check_mark:                                                                         | Credits applied to this filing, reducing the amount due.                                   | 10.00                                                                                      |
| `deferredTransactionCount`                                                                 | *number*                                                                                   | :heavy_check_mark:                                                                         | Number of transactions deferred out of this filing's period.                               |                                                                                            |