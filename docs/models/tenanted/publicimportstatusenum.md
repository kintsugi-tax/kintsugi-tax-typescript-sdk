# PublicImportStatusEnum

Frozen projection of the import lifecycle status.

Mirrors ``ImportStatusEnum`` except ``ARCHIVED``: an archived import is hidden
from every read on this surface (byte-identical 404), so the value can never
reach a response.

## Example Usage

```typescript
import { PublicImportStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicImportStatusEnum = "VALIDATING";
```

## Values

```typescript
"NEW" | "SUBMITTED" | "VIRUS_SCAN_FAILED" | "VALIDATION_SUBMIT" | "VALIDATING" | "VALIDATION_SUCCESS" | "VALIDATION_FAILURE" | "IMPORT_STARTED" | "IMPORTING" | "FAILURE" | "SUCCESS" | "CANCELLED" | "CONFIRM_PENDING"
```