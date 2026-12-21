# PublicCustomerSortEnum

Sort keys for ``GET /customers``. Defaults to ``createdAt``.

## Example Usage

```typescript
import { PublicCustomerSortEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicCustomerSortEnum = "city";
```

## Values

```typescript
"createdAt" | "name" | "street1" | "city" | "state" | "postalCode" | "country" | "status"
```