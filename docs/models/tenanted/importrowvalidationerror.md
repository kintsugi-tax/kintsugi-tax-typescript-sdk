# ImportRowValidationError

One field-level validation failure on a previewed row.

## Example Usage

```typescript
import { ImportRowValidationError } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportRowValidationError = {
  field: "<value>",
  message: "<value>",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `field`                                        | *string*                                       | :heavy_check_mark:                             | Name of the CSV column that failed validation. |
| `message`                                      | *string*                                       | :heavy_check_mark:                             | Human-readable reason the value failed.        |