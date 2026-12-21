# PublicFeeTypeEnum

Label for a filing's fees amount.

Null on the filing when the fee was recorded before the label existed.
Does not change the amount due.

## Example Usage

```typescript
import { PublicFeeTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicFeeTypeEnum = "PENALTY";
```

## Values

```typescript
"PENALTY" | "INTEREST" | "OTHER"
```