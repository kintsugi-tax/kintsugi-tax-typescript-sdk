# ExemptionPage

A keyset-paginated page of exemptions.

## Example Usage

```typescript
import { ExemptionPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionPage = {
  items: [],
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                             | [tenanted.Exemption](../../models/tenanted/exemption.md)[]                                                          | :heavy_check_mark:                                                                                                  | The exemptions on this page.                                                                                        |
| `nextCursor`                                                                                                        | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the next page. `null` when this is the last page. Send it back as `cursor`; do not parse it.      |
| `previousCursor`                                                                                                    | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the previous page. `null` when this is the first page. Send it back as `cursor`; do not parse it. |
| `hasMore`                                                                                                           | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists after this one.                                                                               |
| `hasPrevious`                                                                                                       | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists before this one.                                                                              |