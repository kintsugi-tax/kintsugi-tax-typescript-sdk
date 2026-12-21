# PublicConnectionSortEnum

Sort keys for ``GET /connections``. Omitted, the list is unsorted (id order).

## Example Usage

```typescript
import { PublicConnectionSortEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicConnectionSortEnum = "updatedAt";
```

## Values

```typescript
"createdAt" | "updatedAt" | "lastSynced" | "storeName" | "status" | "source" | "recordsSynced"
```