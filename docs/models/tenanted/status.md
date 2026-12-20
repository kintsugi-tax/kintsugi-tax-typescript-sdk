# Status

Lifecycle state of the credit note. Send `CANCELLED` to reverse it without deleting it; amounts and lines are otherwise unaffected. Omit to keep the current status; it does NOT default to `COMMITTED`.

## Example Usage

```typescript
import { Status } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: Status = "COMMITTED";
```

## Values

```typescript
"PENDING" | "COMMITTED" | "CANCELLED"
```