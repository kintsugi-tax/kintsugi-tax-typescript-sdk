# PhysicalNexusPage

A keyset-paginated page of physical presences.

## Example Usage

```typescript
import { PhysicalNexusPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PhysicalNexusPage = {
  items: [],
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                   | [tenanted.PhysicalNexus](../../models/tenanted/physicalnexus.md)[]                                        | :heavy_check_mark:                                                                                        | Physical nexus rows on this page.                                                                         |
| `nextCursor`                                                                                              | *string*                                                                                                  | :heavy_minus_sign:                                                                                        | Opaque cursor for the next page. `null` on the last page. Send it back as `cursor`; do not parse it.      |
| `previousCursor`                                                                                          | *string*                                                                                                  | :heavy_minus_sign:                                                                                        | Opaque cursor for the previous page. `null` on the first page. Send it back as `cursor`; do not parse it. |
| `hasMore`                                                                                                 | *boolean*                                                                                                 | :heavy_minus_sign:                                                                                        | Whether a page exists after this one.                                                                     |
| `hasPrevious`                                                                                             | *boolean*                                                                                                 | :heavy_minus_sign:                                                                                        | Whether a page exists before this one.                                                                    |