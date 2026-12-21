# ExemptionExpand

Relations you can embed on an exemption read via the `expand` param.

Declared as the param's type so accepted values are published in OpenAPI and an
unknown value is a 422, like the `sort` / `order` enum params on this surface.

## Example Usage

```typescript
import { ExemptionExpand } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionExpand = "customer";
```

## Values

```typescript
"customer"
```