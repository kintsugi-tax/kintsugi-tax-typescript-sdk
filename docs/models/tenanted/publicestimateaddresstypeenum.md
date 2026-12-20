# PublicEstimateAddressTypeEnum

Which address slot you are sending on a tax estimate.

Provide ``SHIP_TO`` for destination tax; include ``SHIP_FROM`` or
``BILL_FROM`` when origin country affects reverse charge or export
treatment.

## Example Usage

```typescript
import { PublicEstimateAddressTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicEstimateAddressTypeEnum = "SHIP_FROM";
```

## Values

```typescript
"BILL_TO" | "SHIP_TO" | "SHIP_FROM" | "BILL_FROM"
```