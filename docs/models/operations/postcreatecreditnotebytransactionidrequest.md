# POSTCreateCreditNoteByTransactionIdRequest

## Example Usage

```typescript
import { POSTCreateCreditNoteByTransactionIdRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: POSTCreateCreditNoteByTransactionIdRequest = {
  originalTransactionId: "<id>",
  xOrganizationId: "org_12345",
  creditNoteCreate: {
    externalId: "<id>",
    date: new Date("2025-10-26T11:55:43.048Z"),
    status: "PENDING",
    totalAmount: 4871.21,
    currencyEnum: "GNF",
    transactionItems: [],
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `originalTransactionId`                                       | *string*                                                      | :heavy_check_mark:                                            | N/A                                                           |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |
| `creditNoteCreate`                                            | [v1.CreditNoteCreate](../../models/v1/creditnotecreate.md)    | :heavy_check_mark:                                            | N/A                                                           |                                                               |