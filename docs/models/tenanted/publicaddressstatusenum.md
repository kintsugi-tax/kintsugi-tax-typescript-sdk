# PublicAddressStatusEnum

Whether an address has been validated.

An unvalidated address can resolve to the wrong jurisdiction, so this is worth
checking before treating the tax on a transaction as final.

## Example Usage

```typescript
import { PublicAddressStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicAddressStatusEnum = "INVALID";
```

## Values

```typescript
"UNVERIFIED" | "INVALID" | "PARTIALLY_VERIFIED" | "VERIFIED" | "UNVERIFIABLE" | "BLANK"
```