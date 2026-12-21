# PublicConnectionStatusEnum

Whether an integration connection is syncing.

``CONNECTION_ERROR`` means the last sync failed and imported data may be
stale; reconnect or fix credentials before trusting it.

## Example Usage

```typescript
import { PublicConnectionStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicConnectionStatusEnum = "INACTIVE";
```

## Values

```typescript
"ACTIVE" | "INACTIVE" | "CONNECTION_ERROR"
```