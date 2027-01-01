# UpdateTransactionV1TransactionsTransactionIdPutRequest

## Example Usage

```typescript
import { UpdateTransactionV1TransactionsTransactionIdPutRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: UpdateTransactionV1TransactionsTransactionIdPutRequest = {
  transactionId: "<id>",
  xOrganizationId: "org_12345",
  transactionUpdate: {
    organizationId: "<id>",
    externalId: "<id>",
    date: new Date("2027-04-30T21:16:08.181Z"),
    addresses: [],
    transactionItems: [
      {
        organizationId: "<id>",
        date: new Date("2027-05-11T11:36:29.271Z"),
        externalProductId: "<id>",
      },
    ],
    customerUpdate: {},
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `transactionId`                                               | *string*                                                      | :heavy_check_mark:                                            | N/A                                                           |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |
| `transactionUpdate`                                           | [v1.TransactionUpdate](../../models/v1/transactionupdate.md)  | :heavy_check_mark:                                            | N/A                                                           |                                                               |