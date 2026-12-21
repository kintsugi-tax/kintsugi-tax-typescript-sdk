# CreateTransactionTransactionsPostRequest

## Example Usage

```typescript
import { CreateTransactionTransactionsPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: CreateTransactionTransactionsPostRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  transactionCreate: {
    externalId: "order-1001",
    date: new Date("2025-07-07T01:27:18.843Z"),
    originalTransactionId: "tran_12345",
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
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              | Example                                                                  |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `apiVersion`                                                             | [RFCDate](../../types/rfcdate.md)                                        | :heavy_minus_sign:                                                       | N/A                                                                      |                                                                          |
| `organizationId`                                                         | *string*                                                                 | :heavy_minus_sign:                                                       | Target organization id (Organization-Id selector).                       | orgn_12345                                                               |
| `connectionId`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Target connection id; resolves to its organization.                      | conn_12345                                                               |
| `entityId`                                                               | *string*                                                                 | :heavy_minus_sign:                                                       | Platform entity id; resolves to a connection's organization.             | realm_12345                                                              |
| `entitySource`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Optional source to disambiguate an Entity-Id.                            | QUICKBOOKS                                                               |
| `transactionCreate`                                                      | [tenanted.TransactionCreate](../../models/tenanted/transactioncreate.md) | :heavy_check_mark:                                                       | N/A                                                                      |                                                                          |