# TaxExemptionEnum

This enum is used to determine if a transaction is exempt from tax.

## Example Usage

```typescript
import { TaxExemptionEnum } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: TaxExemptionEnum = "IMPORTED";
```

## Values

```typescript
"PRODUCT" | "TRANSACTION" | "CUSTOMER" | "WHOLESALE" | "PARTIAL_CERTIFICATE" | "MPU_REGULAR_LONG_TERM_PURCHASE" | "MPU_REGULAR_ONE_TIME_PURCHASE" | "MPU_BLANKET" | "REGION" | "REVERSE_CHARGE" | "ZERO_RATE_TAX" | "HIGH_VALUE_PHYSICAL_GOODS" | "EXPORT" | "ZERO_VALUE_ITEM" | "NO_RULE_FOUND" | "IMPORTED" | "ZERO_RATE_NOT_EXEMPT"
```