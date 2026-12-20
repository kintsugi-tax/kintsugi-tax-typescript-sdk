# ValidationError

## Example Usage

```typescript
import { ValidationError } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: ValidationError = {
  loc: [
    929957,
  ],
  msg: "<value>",
  type: "<value>",
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `loc`                                    | *v1.Loc*[]                               | :heavy_check_mark:                       | N/A                                      |
| `msg`                                    | *string*                                 | :heavy_check_mark:                       | N/A                                      |
| `type`                                   | *string*                                 | :heavy_check_mark:                       | N/A                                      |
| `input`                                  | *any*                                    | :heavy_minus_sign:                       | N/A                                      |
| `ctx`                                    | [v1.Context](../../models/v1/context.md) | :heavy_minus_sign:                       | N/A                                      |