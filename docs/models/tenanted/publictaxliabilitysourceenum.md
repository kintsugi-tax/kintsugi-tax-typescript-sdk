# PublicTaxLiabilitySourceEnum

Which figure backs a transaction's tax liability.

`CALCULATED` means the tax Kintsugi calculated backs the liability; `COLLECTED`
means the tax the source system reported it already collected does.

## Example Usage

```typescript
import { PublicTaxLiabilitySourceEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicTaxLiabilitySourceEnum = "COLLECTED";
```

## Values

```typescript
"CALCULATED" | "COLLECTED"
```