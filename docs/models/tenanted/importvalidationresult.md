# ImportValidationResult

Result of validating a CSV file's contents.

## Example Usage

```typescript
import { ImportValidationResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportValidationResult = {
  isValid: true,
  fileName: "example.file",
  rowCount: 551350,
  resultData: [
    {
      transactionExternalId: "<id>",
      publicTransactionStatusEnum: "FULLY_REFUNDED",
      date: new Date("2026-07-28T12:00:00Z"),
      publicCurrencyEnum: "USD",
      customerId: "<id>",
      productExternalId: "<id>",
      amount: "10.00",
      taxAmount: "10.00",
      quantity: "3",
      exempt: true,
      discountAmount: "10.00",
      taxRate: "0.082500000",
    },
  ],
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `isValid`                                                                                                                   | *boolean*                                                                                                                   | :heavy_check_mark:                                                                                                          | True when every row passed validation.                                                                                      |
| `fileName`                                                                                                                  | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | Name of the file that was validated.                                                                                        |
| `rowCount`                                                                                                                  | *number*                                                                                                                    | :heavy_check_mark:                                                                                                          | Number of data rows found in the file.                                                                                      |
| `errors`                                                                                                                    | *string*[]                                                                                                                  | :heavy_minus_sign:                                                                                                          | Human-readable validation error messages. Empty when isValid is true.                                                       |
| `resultData`                                                                                                                | [tenanted.ImportPreviewRow](../../models/tenanted/importpreviewrow.md)[]                                                    | :heavy_minus_sign:                                                                                                          | Rows that passed validation, parsed and normalized. Empty when the file was rejected outright or every row failed.          |
| `errorRows`                                                                                                                 | [tenanted.ImportValidationErrorRow](../../models/tenanted/importvalidationerrorrow.md)[]                                    | :heavy_minus_sign:                                                                                                          | Rows that failed validation, with their raw values and per-field errors.                                                    |
| `fileErrors`                                                                                                                | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | A file-level rejection reason (unsupported source, bad format, duplicate headers). Null unless the whole file was rejected. |