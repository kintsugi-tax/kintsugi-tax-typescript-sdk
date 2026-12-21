# PublicAddressTypeEnum

Which party or location each address on the transaction represents.

Tax jurisdiction usually follows ``SHIP_TO`` (or ``BILL_TO`` when there is
no ship-to). Include ``SHIP_FROM`` / ``BILL_FROM`` for origin-based rules
such as exports and reverse charge.

## Example Usage

```typescript
import { PublicAddressTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicAddressTypeEnum = "BILL_TO";
```

## Values

```typescript
"BILL_TO" | "SHIP_TO" | "SHIP_FROM" | "BILL_FROM"
```