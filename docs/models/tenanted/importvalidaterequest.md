# ImportValidateRequest

Body for ``POST /imports/validate``: check a CSV file's contents before upload.

## Example Usage

```typescript
import { ImportValidateRequest } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportValidateRequest = {
  fileName: "example.file",
  data: "<value>",
  source: "<value>",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `fileName`                                                                                         | *string*                                                                                           | :heavy_check_mark:                                                                                 | Name of the file being validated.                                                                  |
| `data`                                                                                             | *string*                                                                                           | :heavy_check_mark:                                                                                 | Raw CSV file contents.                                                                             |
| `source`                                                                                           | *string*                                                                                           | :heavy_check_mark:                                                                                 | Import source the file was exported for.                                                           |
| `direction`                                                                                        | [tenanted.PublicTransactionDirectionEnum](../../models/tenanted/publictransactiondirectionenum.md) | :heavy_minus_sign:                                                                                 | SALE or PURCHASE for the whole file; blank per-row direction cells take this value.                |