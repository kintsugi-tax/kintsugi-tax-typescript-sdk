# PublicEstimateTaxOutcomeEnum

Outcome of the rule lookup behind a single tax amount.

## Example Usage

```typescript
import { PublicEstimateTaxOutcomeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicEstimateTaxOutcomeEnum = "RULE_EXCLUDED_IN_CALCULATION";
```

## Values

```typescript
"NO_RULE_FOUND" | "RULE_FOUND_TAXABLE" | "RULE_FOUND_NOT_TAXABLE" | "RULE_FOUND_TAXABLE_ZERO_RATE" | "PRODUCT_EXEMPT" | "FROM_IMPORT" | "RULE_EXCLUDED_IN_CALCULATION" | "REVERSE_CHARGE" | "RULE_FOUND_SUPPRESSED_BY_COUNTY"
```