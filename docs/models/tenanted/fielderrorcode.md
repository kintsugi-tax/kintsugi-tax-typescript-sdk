# FieldErrorCode

Machine-readable ``code`` returned for a single invalid request field.

## Example Usage

```typescript
import { FieldErrorCode } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FieldErrorCode = "invalid_value";
```

## Values

```typescript
"missing" | "invalid_type" | "invalid_value" | "out_of_range"
```