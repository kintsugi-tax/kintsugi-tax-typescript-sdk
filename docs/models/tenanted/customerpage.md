# CustomerPage

A page of customers with opaque cursors to the adjacent pages.

## Example Usage

```typescript
import { CustomerPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: CustomerPage = {
  items: [],
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `items`                                                                                     | [tenanted.Customer](../../models/tenanted/customer.md)[]                                    | :heavy_check_mark:                                                                          | The customers on this page.                                                                 |
| `nextCursor`                                                                                | *string*                                                                                    | :heavy_minus_sign:                                                                          | Opaque cursor for the next page, or `null` on the last page. Pass it back as `cursor`.      |
| `previousCursor`                                                                            | *string*                                                                                    | :heavy_minus_sign:                                                                          | Opaque cursor for the previous page, or `null` on the first page. Pass it back as `cursor`. |
| `hasMore`                                                                                   | *boolean*                                                                                   | :heavy_minus_sign:                                                                          | Whether a page exists after this one.                                                       |
| `hasPrevious`                                                                               | *boolean*                                                                                   | :heavy_minus_sign:                                                                          | Whether a page exists before this one.                                                      |