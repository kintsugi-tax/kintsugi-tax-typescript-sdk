# TransactionTotals

Transaction counts summed across a nexus's measurement windows.

## Example Usage

```typescript
import { TransactionTotals } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TransactionTotals = {
  total: 811774,
  included: 4338,
  exempted: 335299,
  marketplace: 133586,
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `total`                                          | *number*                                         | :heavy_check_mark:                               | Transactions in the summed windows.              |
| `included`                                       | *number*                                         | :heavy_check_mark:                               | Of those, the ones counted toward the threshold. |
| `exempted`                                       | *number*                                         | :heavy_check_mark:                               | Of those, the ones exempted from the threshold.  |
| `marketplace`                                    | *number*                                         | :heavy_check_mark:                               | Of those, the ones facilitated by a marketplace. |