# PublicEstimateExemptionReasonEnum

Why a line's tax was removed or reduced.

Most reasons mean the line was exempt. ``PARTIAL_CERTIFICATE`` means the line
stayed taxable at a rate reduced by the customer's partial-exemption certificate.

## Example Usage

```typescript
import { PublicEstimateExemptionReasonEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicEstimateExemptionReasonEnum = "MPU_BLANKET";
```

## Values

```typescript
"PRODUCT" | "TRANSACTION" | "CUSTOMER" | "WHOLESALE" | "PARTIAL_CERTIFICATE" | "MPU_REGULAR_LONG_TERM_PURCHASE" | "MPU_REGULAR_ONE_TIME_PURCHASE" | "MPU_BLANKET" | "REGION" | "REVERSE_CHARGE" | "ZERO_RATE_TAX" | "HIGH_VALUE_PHYSICAL_GOODS" | "EXPORT" | "ZERO_VALUE_ITEM" | "NO_RULE_FOUND" | "IMPORTED" | "ZERO_RATE_NOT_EXEMPT"
```