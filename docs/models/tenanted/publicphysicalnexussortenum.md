# PublicPhysicalNexusSortEnum

Sort keys for ``GET /physical-nexus``. Omit to page in the default jurisdiction order.

## Example Usage

```typescript
import { PublicPhysicalNexusSortEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicPhysicalNexusSortEnum = "createdAt";
```

## Values

```typescript
"countryCode" | "stateCode" | "category" | "startDate" | "endDate" | "createdAt"
```