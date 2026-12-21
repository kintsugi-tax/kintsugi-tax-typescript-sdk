# UpdateRegistrationRegistrationsRegistrationIdPatchRequest

## Example Usage

```typescript
import { UpdateRegistrationRegistrationsRegistrationIdPatchRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: UpdateRegistrationRegistrationsRegistrationIdPatchRequest = {
  registrationId: "<id>",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  registrationUpdate: {
    registrationDate: new RFCDate("2026-01-01"),
    registrationEmail: "tax@example.com",
    createFilingsFrom: new RFCDate("2026-01-01"),
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                | Example                                                                    |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `registrationId`                                                           | *string*                                                                   | :heavy_check_mark:                                                         | The unique identifier of the registration.                                 |                                                                            |
| `apiVersion`                                                               | [RFCDate](../../types/rfcdate.md)                                          | :heavy_minus_sign:                                                         | N/A                                                                        |                                                                            |
| `organizationId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | Target organization id (Organization-Id selector).                         | orgn_12345                                                                 |
| `connectionId`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | Target connection id; resolves to its organization.                        | conn_12345                                                                 |
| `entityId`                                                                 | *string*                                                                   | :heavy_minus_sign:                                                         | Platform entity id; resolves to a connection's organization.               | realm_12345                                                                |
| `entitySource`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | Optional source to disambiguate an Entity-Id.                              | QUICKBOOKS                                                                 |
| `registrationUpdate`                                                       | [tenanted.RegistrationUpdate](../../models/tenanted/registrationupdate.md) | :heavy_check_mark:                                                         | N/A                                                                        |                                                                            |