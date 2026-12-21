# ConnectionPage

A keyset (cursor) page of connections.

## Example Usage

```typescript
import { ConnectionPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ConnectionPage = {
  items: [],
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                             | [tenanted.Connection](../../models/tenanted/connection.md)[]                                                        | :heavy_check_mark:                                                                                                  | The results on this page. Empty when there are none.                                                                |
| `nextCursor`                                                                                                        | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the next page. `null` when this is the last page. Send it back as `cursor`; do not parse it.      |
| `previousCursor`                                                                                                    | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the previous page. `null` when this is the first page. Send it back as `cursor`; do not parse it. |
| `hasMore`                                                                                                           | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists after this one.                                                                               |
| `hasPrevious`                                                                                                       | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists before this one.                                                                              |