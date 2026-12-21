# TransactionArchiveResult

Confirmation that a transaction was archived.

## Example Usage

```typescript
import { TransactionArchiveResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TransactionArchiveResult = {
  id: "<id>",
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `id`                                                      | *string*                                                  | :heavy_check_mark:                                        | Id of the transaction that was archived.                  |
| `archived`                                                | *boolean*                                                 | :heavy_minus_sign:                                        | Always `true`. Archiving is one-way and cannot be undone. |