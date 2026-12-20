# PublicTransactionDirectionEnum

Whether the organization made the sale or made the purchase.

Both are returned. Filter on this if you only want one side.

## Example Usage

```typescript
import { PublicTransactionDirectionEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicTransactionDirectionEnum = "SALE";
```

## Values

```typescript
"SALE" | "PURCHASE"
```