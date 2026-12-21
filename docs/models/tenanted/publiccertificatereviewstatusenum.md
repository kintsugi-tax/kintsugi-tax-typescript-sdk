# PublicCertificateReviewStatusEnum

Review status of a certificate uploaded against an exemption request.

## Example Usage

```typescript
import { PublicCertificateReviewStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicCertificateReviewStatusEnum = "SUGGESTED_REJECT";
```

## Values

```typescript
"QUEUED" | "PROCESSING" | "UNSUPPORTED" | "SUGGESTED_REJECT" | "DUPLICATE" | "NEEDS_REVIEW" | "READY_TO_APPROVE" | "APPROVED" | "REJECTED"
```