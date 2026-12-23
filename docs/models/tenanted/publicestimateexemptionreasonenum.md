# PublicEstimateExemptionReasonEnum

Why a line's tax was removed or reduced.

Most reasons mean the line was exempt. ``PARTIAL_CERTIFICATE`` means the line
stayed taxable at a rate reduced by the customer's partial-exemption certificate.

## Example Usage

```typescript
import { PublicEstimateExemptionReasonEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicEstimateExemptionReasonEnum = "BLANKET";
```

## Values

```typescript
"PRODUCT" | "TRANSACTION" | "CUSTOMER" | "WHOLESALE" | "PARTIAL_CERTIFICATE" | "REGULAR_LONG_TERM_PURCHASE" | "REGULAR_ONE_TIME_PURCHASE" | "BLANKET" | "REGION" | "REVERSE_CHARGE" | "ZERO_RATE_TAX" | "HIGH_VALUE_PHYSICAL_GOODS" | "EXPORT" | "ZERO_VALUE_ITEM" | "NO_RULE_FOUND" | "IMPORTED" | "ZERO_RATE_NOT_EXEMPT"
```