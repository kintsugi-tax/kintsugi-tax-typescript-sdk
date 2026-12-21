# PublicNetsuiteSyncModeEnum

Which NetSuite transaction types a connection syncs.

## Example Usage

```typescript
import { PublicNetsuiteSyncModeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicNetsuiteSyncModeEnum = "INVOICE_ONLY";
```

## Values

```typescript
"INVOICE_ONLY" | "SALES_ORDER_ONLY" | "SALES_ORDER_AND_INVOICE" | "CASH_SALE_ONLY" | "INVOICE_AND_CASH_SALE" | "ALL"
```