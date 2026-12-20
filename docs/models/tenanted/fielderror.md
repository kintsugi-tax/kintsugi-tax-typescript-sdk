# FieldError

One request field that failed validation.

## Example Usage

```typescript
import { FieldError } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FieldError = {
  field: "lineItems[0].taxDate",
  fieldErrorCode: "invalid_value",
  message: "This field is required.",
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                | Example                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `field`                                                                                                                                    | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | Location of the field in the request. Nested fields are dot-separated and a list entry carries its position, as in `lineItems[0].taxDate`. | lineItems[0].taxDate                                                                                                                       |
| `fieldErrorCode`                                                                                                                           | [tenanted.FieldErrorCode](../../models/tenanted/fielderrorcode.md)                                                                         | :heavy_check_mark:                                                                                                                         | Machine-readable ``code`` returned for a single invalid request field.                                                                     |                                                                                                                                            |
| `message`                                                                                                                                  | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | Human-readable description of what is wrong with this field.                                                                               | This field is required.                                                                                                                    |