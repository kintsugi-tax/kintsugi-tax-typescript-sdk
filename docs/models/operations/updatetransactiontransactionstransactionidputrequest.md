# UpdateTransactionTransactionsTransactionIdPutRequest

## Example Usage

```typescript
import { UpdateTransactionTransactionsTransactionIdPutRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: UpdateTransactionTransactionsTransactionIdPutRequest = {
  transactionId: "<id>",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  transactionUpdate: {
    externalId: "order-1001",
    date: new Date("2026-09-17T03:04:55.958Z"),
    publicCurrencyEnum: "USD",
    totalAmount: "10.00",
    addresses: [
      {
        publicAddressTypeEnum: "SHIP_TO",
        countryCode: "US",
      },
    ],
    items: [
      {
        externalProductId: "SKU-ABC",
        date: new Date("2026-02-07T22:09:30.927Z"),
        quantity: "3",
        amount: "10.00",
        taxAmountImported: "10.00",
        taxableAmount: "10.00",
      },
    ],
    source: "API",
    requiresExemption: {
      publicExemptionTypeEnum: "mpu_blanket",
      jurisdictionUsePercent: "25.00",
      startDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      countryCode: "US",
      jurisdiction: "CA",
      fein: "12-3456789",
      salesTaxId: "ST-98765",
    },
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              | Example                                                                  |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `transactionId`                                                          | *string*                                                                 | :heavy_check_mark:                                                       | The unique identifier of the transaction to update.                      |                                                                          |
| `apiVersion`                                                             | [RFCDate](../../types/rfcdate.md)                                        | :heavy_minus_sign:                                                       | N/A                                                                      |                                                                          |
| `organizationId`                                                         | *string*                                                                 | :heavy_minus_sign:                                                       | Target organization id (Organization-Id selector).                       | orgn_12345                                                               |
| `connectionId`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Target connection id; resolves to its organization.                      | conn_12345                                                               |
| `entityId`                                                               | *string*                                                                 | :heavy_minus_sign:                                                       | Platform entity id; resolves to a connection's organization.             | realm_12345                                                              |
| `entitySource`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Optional source to disambiguate an Entity-Id.                            | QUICKBOOKS                                                               |
| `transactionUpdate`                                                      | [tenanted.TransactionUpdate](../../models/tenanted/transactionupdate.md) | :heavy_check_mark:                                                       | N/A                                                                      |                                                                          |