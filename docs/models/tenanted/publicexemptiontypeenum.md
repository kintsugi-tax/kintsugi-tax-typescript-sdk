# PublicExemptionTypeEnum

Scope of the exemption certificate.

``CUSTOMER`` and ``WHOLESALE`` exempt by buyer. ``TRANSACTION`` exempts one
sale. ``REVERSE_CHARGE`` shifts liability to the buyer. ``PARTIAL`` reduces
tax from a named form. California MPU types are Regular or Blanket.

## Example Usage

```typescript
import { PublicExemptionTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicExemptionTypeEnum = "reverse_charge";
```

## Values

```typescript
"customer" | "wholesale" | "transaction" | "reverse_charge" | "partial" | "mpu_regular_long_term_purchase" | "mpu_regular_one_time_purchase" | "mpu_blanket"
```