# UpdateCreditNoteTransactionsTransactionIdPatchResponse

## Example Usage

```typescript
import { UpdateCreditNoteTransactionsTransactionIdPatchResponse } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: UpdateCreditNoteTransactionsTransactionIdPatchResponse = {
  headers: {
    "key": [],
    "key1": [
      "<value 1>",
    ],
    "key2": [
      "<value 1>",
    ],
  },
  result: {
    id: "<id>",
    organizationId: "<id>",
    externalId: "<id>",
    date: new Date("2026-07-28T12:00:00Z"),
    publicTransactionTypeEnum: "FULL_CREDIT_NOTE",
    publicTransactionStatusEnum: "FULLY_REFUNDED",
    publicTransactionDirectionEnum: "PURCHASE",
    source: "API",
    publicCurrencyEnum: "USD",
    totalAmount: "10.00",
    taxableAmount: "10.00",
    totalTaxAmountImported: "10.00",
    totalTaxAmountCalculated: "10.00",
    totalTaxLiabilityAmount: "10.00",
    totalDiscount: "10.00",
    finalTotalAmount: "10.00",
    hasExemptions: true,
    locked: false,
    processingStatus: "PROCESSED",
    publicTaxLiabilitySourceEnum: "COLLECTED",
    publicAddressStatusEnum: "UNVERIFIABLE",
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
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `headers`                                                    | Record<string, *string*[]>                                   | :heavy_check_mark:                                           | N/A                                                          |
| `result`                                                     | [tenanted.Transaction](../../models/tenanted/transaction.md) | :heavy_check_mark:                                           | N/A                                                          |