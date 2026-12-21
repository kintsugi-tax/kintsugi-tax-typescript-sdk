# PublicCustomerAddressStatusEnum

Whether the customer's address has been validated.

An unverified or invalid address can resolve to the wrong jurisdiction, so
check this before treating tax on the customer as final.

## Example Usage

```typescript
import { PublicCustomerAddressStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicCustomerAddressStatusEnum = "PARTIALLY_VERIFIED";
```

## Values

```typescript
"UNVERIFIED" | "INVALID" | "PARTIALLY_VERIFIED" | "VERIFIED" | "UNVERIFIABLE" | "BLANK"
```