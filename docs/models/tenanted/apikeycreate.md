# ApiKeyCreate

Fields for creating an API key.

## Example Usage

```typescript
import { ApiKeyCreate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ApiKeyCreate = {
  expiresAt: new Date("2050-01-01T00:00:00Z"),
};
```

## Fields

| Field                                                                                                                     | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               | Example                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `publicApiKeyKindEnum`                                                                                                    | [tenanted.PublicApiKeyKindEnum](../../models/tenanted/publicapikeykindenum.md)                                            | :heavy_minus_sign:                                                                                                        | Whether an API key belongs to a user or to a service, as published on the tenanted API.                                   |                                                                                                                           |
| `expiresAt`                                                                                                               | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                             | :heavy_minus_sign:                                                                                                        | When the key should expire (RFC-3339 UTC with an explicit Z). Must be in the future. Omit for a key that does not expire. | 2050-01-01T00:00:00Z                                                                                                      |