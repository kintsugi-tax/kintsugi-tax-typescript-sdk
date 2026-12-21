# PublicRegistrationStatusEnum

Where a jurisdiction registration stands in onboarding and filing.

``REGISTERED`` means returns can be filed. ``PROCESSING`` / ``VALIDATING``
mean setup is still in progress. ``SELF_MANAGED`` means the org files
outside Kintsugi.

## Example Usage

```typescript
import { PublicRegistrationStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicRegistrationStatusEnum = "DEREGISTERED";
```

## Values

```typescript
"REGISTERED" | "PROCESSING" | "UNREGISTERED" | "DEREGISTERING" | "DEREGISTERED" | "CANCELLED" | "VALIDATING" | "AWAITING_CLARIFICATION" | "SELF_MANAGED"
```