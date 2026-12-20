# Processingstatus

How far the transaction has progressed through processing (address resolution, exemption, nexus, tax calculation). `PROCESSED` means tax calculation has completed.

## Example Usage

```typescript
import { Processingstatus } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: Processingstatus = "PROCESSED";
```

## Values

```typescript
"ADDRESS_DONE" | "DEFERRED_FROM_FILING" | "EXCLUDED_IN_CALCULATION" | "EXEMPT_DONE" | "NEEDS_REFETCH" | "NEXUS_DONE" | "PROCESSED" | "QUEUED"
```