# PublicTransactionSortEnum

Sort keys for ``GET /transactions``. Defaults to ``date`` (newest first).

``totalAmount`` sorts numerically; ``status`` and ``country`` are categorical.

## Example Usage

```typescript
import { PublicTransactionSortEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicTransactionSortEnum = "totalAmount";
```

## Values

```typescript
"date" | "totalAmount" | "status" | "country"
```