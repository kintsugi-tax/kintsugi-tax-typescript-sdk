# PublicExemptionRequestStatusEnum

Progress of a certificate-collection request sent to a customer.

Poll until ``COMPLETED`` or ``REJECTED``. ``PARTIALLY_COMPLETED`` means some
jurisdictions still need certificates.

## Example Usage

```typescript
import { PublicExemptionRequestStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicExemptionRequestStatusEnum = "COMPLETED";
```

## Values

```typescript
"SENT" | "IN_REVIEW" | "PARTIALLY_COMPLETED" | "COMPLETED" | "REJECTED" | "CANCELLED"
```