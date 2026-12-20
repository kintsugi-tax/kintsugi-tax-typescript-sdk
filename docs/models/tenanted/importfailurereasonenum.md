# ImportFailureReasonEnum

Why an import failed, as published on the tenanted ``Import``.

There is no internal counterpart: the stored failure payload takes many
shapes, and ``domains.import_failure`` collapses them onto this vocabulary.
The values are the wire contract, so they never change once released.

## Example Usage

```typescript
import { ImportFailureReasonEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportFailureReasonEnum = "upload_unavailable";
```

## Values

```typescript
"duplicate_content" | "virus_scan_failed" | "upload_unavailable" | "upload_size_mismatch" | "unsupported_file_type" | "invalid_workbook" | "validation_failed" | "import_failed"
```