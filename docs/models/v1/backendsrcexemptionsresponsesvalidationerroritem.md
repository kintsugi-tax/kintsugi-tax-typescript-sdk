# BackendSrcExemptionsResponsesValidationErrorItem

## Example Usage

```typescript
import { BackendSrcExemptionsResponsesValidationErrorItem } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: BackendSrcExemptionsResponsesValidationErrorItem = {
  type: "<value>",
  loc: [
    "<value 1>",
    "<value 2>",
  ],
  msg: "<value>",
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `type`                                                                                          | *string*                                                                                        | :heavy_check_mark:                                                                              | Validation issues, such as missing required<br/>                    fields or invalid field values. |
| `loc`                                                                                           | *string*[]                                                                                      | :heavy_check_mark:                                                                              | Location of error                                                                               |
| `msg`                                                                                           | *string*                                                                                        | :heavy_check_mark:                                                                              | Error message                                                                                   |
| `input`                                                                                         | *any*                                                                                           | :heavy_minus_sign:                                                                              | Invalid input value. Always sent, and null when the error has no input.                         |
| `ctx`                                                                                           | Record<string, *any*>                                                                           | :heavy_minus_sign:                                                                              | Additional context. An empty object when the error has no context.                              |