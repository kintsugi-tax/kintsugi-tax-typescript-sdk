# PublicTransactionStatusEnum

Settlement state of the transaction.

Only ``COMMITTED`` rows count toward filed liability. ``PENDING`` may still
change; refund and cancelled states net against the original sale.

## Example Usage

```typescript
import { PublicTransactionStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicTransactionStatusEnum = "FULLY_REFUNDED";
```

## Values

```typescript
"PENDING" | "COMMITTED" | "CANCELLED" | "FULLY_REFUNDED" | "PARTIALLY_REFUNDED" | "INVALID"
```