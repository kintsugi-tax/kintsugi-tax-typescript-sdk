# PublicOrganizationStatusEnum

Whether the organization is available in your credential scope.

Listed orgs are ``ACTIVE``; ``ARCHIVED`` orgs are hidden from lists. By id, an
``ARCHIVED`` org returns 404, except to a signed-in user who is a direct member
of it. Ignore unrecognized values.

## Example Usage

```typescript
import { PublicOrganizationStatusEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicOrganizationStatusEnum = "ACTIVE";
```

## Values

```typescript
"ACTIVE" | "ARCHIVED"
```