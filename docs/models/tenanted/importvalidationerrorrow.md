# ImportValidationErrorRow

One CSV row that failed validation, with its raw values and why.

## Example Usage

```typescript
import { ImportValidationErrorRow } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportValidationErrorRow = {
  rowNumber: 599679,
  row: {
    "key": "<value>",
    "key1": "<value>",
  },
  errors: [],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `rowNumber`                                                                              | *number*                                                                                 | :heavy_check_mark:                                                                       | 0-based row number in the uploaded file, excluding the header.                           |
| `row`                                                                                    | Record<string, *string*>                                                                 | :heavy_check_mark:                                                                       | Raw, untransformed column values from the row, keyed by CSV header.                      |
| `errors`                                                                                 | [tenanted.ImportRowValidationError](../../models/tenanted/importrowvalidationerror.md)[] | :heavy_check_mark:                                                                       | Field-level validation failures for this row.                                            |