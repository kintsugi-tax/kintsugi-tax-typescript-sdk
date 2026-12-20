# RelatedTransactions

The set of transactions related to a requested transaction.

## Example Usage

```typescript
import { RelatedTransactions } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: RelatedTransactions = {
  items: [
    {
      id: "<id>",
      externalId: "<id>",
      date: new Date("2026-07-28T12:00:00Z"),
      countryCode: "US",
      publicTransactionStatusEnum: "PARTIALLY_REFUNDED",
      totalAmount: "10.00",
      totalTaxAmountCalculated: "10.00",
      publicCurrencyEnum: "USD",
      destinationCurrency: "USD",
      convertedTotalAmount: "10.00",
      convertedTotalTaxAmountCalculated: "10.00",
    },
  ],
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `items`                                                                      | [tenanted.RelatedTransaction](../../models/tenanted/relatedtransaction.md)[] | :heavy_minus_sign:                                                           | Transactions related to the requested one; empty when there are none.        |