# PublicCustomerStatusEnum

Whether the customer record is in use or retired.

``ARCHIVED`` customers are excluded from active workflows; filter or branch
on this when syncing customer lists.

## Example Usage

```typescript
import { PublicCustomerStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicCustomerStatusEnum = "ARCHIVED";
```

## Values

```typescript
"ACTIVE" | "ARCHIVED"
```