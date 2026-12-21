# PublicTransactionTypeEnum

Document shape of the transaction.

Credit-note and tax-refund types reverse or adjust prior sales; use this to
separate forward sales from reversals when aggregating revenue or tax.

## Example Usage

```typescript
import { PublicTransactionTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicTransactionTypeEnum = "PARTIAL_CREDIT_NOTE";
```

## Values

```typescript
"SALE" | "FULL_CREDIT_NOTE" | "PARTIAL_CREDIT_NOTE" | "TAX_REFUND" | "TAX_COLLECTION"
```