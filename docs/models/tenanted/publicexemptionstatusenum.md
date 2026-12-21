# PublicExemptionStatusEnum

Whether an exemption currently removes tax on matching sales.

Only ``ACTIVE`` applies at calculation time. ``EXPIRED`` and ``DEACTIVATED``
are historical; ``ARCHIVED`` records are not returned by list or by-id reads.

## Example Usage

```typescript
import { PublicExemptionStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicExemptionStatusEnum = "INACTIVE";
```

## Values

```typescript
"ACTIVE" | "INACTIVE" | "EXPIRED" | "DEACTIVATED" | "ARCHIVED"
```