# ImportIngestRequest

Body to start importing the validated rows.

## Example Usage

```typescript
import { ImportIngestRequest } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportIngestRequest = {
  submitMode: "ALL",
  idempotencyKey: "<value>",
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `submitMode`                                                                                                  | [tenanted.Submitmode](../../models/tenanted/submitmode.md)                                                    | :heavy_check_mark:                                                                                            | ALL requires every row to have passed validation. VALID_ONLY imports the rows that passed and skips the rest. |
| `idempotencyKey`                                                                                              | *string*                                                                                                      | :heavy_check_mark:                                                                                            | Caller-supplied key so a retried import request does not queue twice.                                         |