# TransactionArchiveRequest

Request body to archive a transaction.

## Example Usage

```typescript
import { TransactionArchiveRequest } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TransactionArchiveRequest = {
  transactionId: "tran_12345",
};
```

## Fields

| Field                             | Type                              | Required                          | Description                       | Example                           |
| --------------------------------- | --------------------------------- | --------------------------------- | --------------------------------- | --------------------------------- |
| `transactionId`                   | *string*                          | :heavy_check_mark:                | Id of the transaction to archive. | tran_12345                        |