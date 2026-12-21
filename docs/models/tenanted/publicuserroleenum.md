# PublicUserRoleEnum

Permission tier for an organization member.

``OWNER`` and ``ADMIN`` can manage settings and users; ``MEMBER`` has
read-focused access. Ignore unrecognized values.

## Example Usage

```typescript
import { PublicUserRoleEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicUserRoleEnum = "ADMIN";
```

## Values

```typescript
"OWNER" | "ADMIN" | "MEMBER"
```