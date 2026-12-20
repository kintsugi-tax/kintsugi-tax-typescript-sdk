# Submitmode

ALL requires every row to have passed validation. VALID_ONLY imports the rows that passed and skips the rest.

## Example Usage

```typescript
import { Submitmode } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: Submitmode = "ALL";
```

## Values

```typescript
"ALL" | "VALID_ONLY"
```