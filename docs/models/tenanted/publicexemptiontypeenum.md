# PublicExemptionTypeEnum

Scope of the exemption certificate.

``CUSTOMER`` and ``WHOLESALE`` exempt by buyer; ``TRANSACTION`` exempts a
specific sale; ``REVERSE_CHARGE`` shifts liability to the buyer under B2B
rules. ``PARTIAL`` is a customer exemption for a named certificate form
that reduces tax rather than removing it.

## Example Usage

```typescript
import { PublicExemptionTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicExemptionTypeEnum = "transaction";
```

## Values

```typescript
"customer" | "wholesale" | "transaction" | "reverse_charge" | "partial"
```