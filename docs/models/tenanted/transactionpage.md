# TransactionPage

A keyset-paginated page of transactions.

## Example Usage

```typescript
import { TransactionPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TransactionPage = {
  items: [
    {
      id: "<id>",
      organizationId: "<id>",
      externalId: "<id>",
      date: new Date("2026-07-28T12:00:00Z"),
      publicTransactionTypeEnum: "TAX_REFUND",
      publicTransactionStatusEnum: "PARTIALLY_REFUNDED",
      publicTransactionDirectionEnum: "SALE",
      source: "API",
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      taxableAmount: "10.00",
      totalTaxAmountImported: "10.00",
      totalTaxAmountCalculated: "10.00",
      totalTaxLiabilityAmount: "10.00",
      totalDiscount: "10.00",
      finalTotalAmount: "10.00",
      hasExemptions: false,
      locked: true,
      processingStatus: "PROCESSED",
      publicTaxLiabilitySourceEnum: "COLLECTED",
      publicAddressStatusEnum: "INVALID",
      destinationCurrency: "USD",
      conversionRate: "25350.123456789",
      convertedTotalAmount: "10.00",
      convertedTotalTaxLiabilityAmount: "10.00",
      convertedTotalDiscount: "10.00",
      convertedFinalTotalAmount: "10.00",
      createdAt: new Date("2026-07-28T12:00:00Z"),
      updatedAt: new Date("2026-07-28T12:00:00Z"),
      addresses: [
        {
          id: "<id>",
          publicAddressTypeEnum: "SHIP_TO",
          countryCode: "US",
          publicAddressStatusEnum: "PARTIALLY_VERIFIED",
        },
      ],
      items: [
        {
          id: "<id>",
          quantity: "3",
          amount: "10.00",
          subtotal: "10.00",
          discount: "10.00",
          taxAmountImported: "10.00",
          taxAmountCalculated: "10.00",
          taxLiabilityAmount: "10.00",
          exempt: true,
          convertedAmount: "10.00",
          convertedSubtotal: "10.00",
          convertedDiscount: "10.00",
          convertedTaxAmountImported: "10.00",
          convertedTaxLiabilityAmount: "10.00",
          taxItems: [
            {
              name: "CA STATE TAX",
              rate: "0.082500000",
              amount: "10.00",
              convertedAmount: "10.00",
              jurisdictionType: "STATE",
              jurisdictionName: "CA",
            },
          ],
        },
      ],
    },
  ],
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `items`                                                                                     | [tenanted.Transaction](../../models/tenanted/transaction.md)[]                              | :heavy_check_mark:                                                                          | The transactions on this page.                                                              |
| `nextCursor`                                                                                | *string*                                                                                    | :heavy_minus_sign:                                                                          | Opaque cursor for the next page, or `null` on the last page. Pass it back as `cursor`.      |
| `previousCursor`                                                                            | *string*                                                                                    | :heavy_minus_sign:                                                                          | Opaque cursor for the previous page, or `null` on the first page. Pass it back as `cursor`. |
| `hasMore`                                                                                   | *boolean*                                                                                   | :heavy_minus_sign:                                                                          | Whether a page exists after this one.                                                       |
| `hasPrevious`                                                                               | *boolean*                                                                                   | :heavy_minus_sign:                                                                          | Whether a page exists before this one.                                                      |