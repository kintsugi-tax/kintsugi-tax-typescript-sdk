# CreditPage

A keyset-paginated page of credits.

## Example Usage

```typescript
import { CreditPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: CreditPage = {
  items: [],
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                             | [tenanted.Credit](../../models/tenanted/credit.md)[]                                                                | :heavy_check_mark:                                                                                                  | The credits on this page.                                                                                           |
| `nextCursor`                                                                                                        | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the next page. `null` when this is the last page. Send it back as `cursor`; do not parse it.      |
| `previousCursor`                                                                                                    | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the previous page. `null` when this is the first page. Send it back as `cursor`; do not parse it. |
| `hasMore`                                                                                                           | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists after this one.                                                                               |
| `hasPrevious`                                                                                                       | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists before this one.                                                                              |