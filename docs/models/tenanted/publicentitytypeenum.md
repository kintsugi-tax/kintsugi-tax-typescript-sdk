# PublicEntityTypeEnum

Legal structure stored on organization details for registration paperwork.

Display as-is. Values outside this set are returned as null. Ignore
unrecognized values.

## Example Usage

```typescript
import { PublicEntityTypeEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicEntityTypeEnum = "LLC";
```

## Values

```typescript
"C_CORPORATION" | "COOPERATIVE_CO_OP" | "CORPORATION" | "GENERAL_PARTNERSHIP" | "HYBRID_LLC" | "JOINT_VENTURE" | "LLC" | "LLC_TAXED_AS_C_CORPORATION" | "LLC_TAXED_AS_S_CORPORATION" | "LIMITED_LIABILITY_LIMITED_PARTNERSHIP" | "LIMITED_LIABILITY_PARTNERSHIP" | "LIMITED_PARTNERSHIP" | "MULTI_MEMBER_LLC" | "NONPROFIT" | "PROFESSIONAL_LLC" | "SINGLE_MEMBER_LLC" | "S_CORPORATION" | "SOLE_PROPRIETORSHIP"
```