# DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest

## Example Usage

```typescript
import { DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value:
  DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest = {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    deregisterRegistrationRequest: {
      closureDate: new RFCDate("2026-02-15"),
      publicDeregistrationReasonEnum: "CLOSING_NEXUS_IN_STATE",
      finalReturnAcknowledged: true,
    },
  };
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `registrationId`                                                                                 | *string*                                                                                         | :heavy_check_mark:                                                                               | The unique identifier of the registration to deregister.                                         |                                                                                                  |
| `apiVersion`                                                                                     | [RFCDate](../../types/rfcdate.md)                                                                | :heavy_minus_sign:                                                                               | N/A                                                                                              |                                                                                                  |
| `organizationId`                                                                                 | *string*                                                                                         | :heavy_minus_sign:                                                                               | Target organization id (Organization-Id selector).                                               | orgn_12345                                                                                       |
| `connectionId`                                                                                   | *string*                                                                                         | :heavy_minus_sign:                                                                               | Target connection id; resolves to its organization.                                              | conn_12345                                                                                       |
| `entityId`                                                                                       | *string*                                                                                         | :heavy_minus_sign:                                                                               | Platform entity id; resolves to a connection's organization.                                     | realm_12345                                                                                      |
| `entitySource`                                                                                   | *string*                                                                                         | :heavy_minus_sign:                                                                               | Optional source to disambiguate an Entity-Id.                                                    | QUICKBOOKS                                                                                       |
| `deregisterRegistrationRequest`                                                                  | [tenanted.DeregisterRegistrationRequest](../../models/tenanted/deregisterregistrationrequest.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |                                                                                                  |