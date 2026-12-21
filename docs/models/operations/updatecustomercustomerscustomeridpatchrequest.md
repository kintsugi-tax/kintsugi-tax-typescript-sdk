# UpdateCustomerCustomersCustomerIdPatchRequest

## Example Usage

```typescript
import { UpdateCustomerCustomersCustomerIdPatchRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: UpdateCustomerCustomersCustomerIdPatchRequest = {
  customerId: "<id>",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  customerUpdate: {
    countryCode: "US",
    taxRegistrations: [
      {
        countryCode: "CA",
        publicCustomerTaxTypeEnum: "gst",
        taxId: "123456789RT0001",
      },
    ],
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        | Example                                                            |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `customerId`                                                       | *string*                                                           | :heavy_check_mark:                                                 | The unique identifier of the customer.                             |                                                                    |
| `apiVersion`                                                       | [RFCDate](../../types/rfcdate.md)                                  | :heavy_minus_sign:                                                 | N/A                                                                |                                                                    |
| `organizationId`                                                   | *string*                                                           | :heavy_minus_sign:                                                 | Target organization id (Organization-Id selector).                 | orgn_12345                                                         |
| `connectionId`                                                     | *string*                                                           | :heavy_minus_sign:                                                 | Target connection id; resolves to its organization.                | conn_12345                                                         |
| `entityId`                                                         | *string*                                                           | :heavy_minus_sign:                                                 | Platform entity id; resolves to a connection's organization.       | realm_12345                                                        |
| `entitySource`                                                     | *string*                                                           | :heavy_minus_sign:                                                 | Optional source to disambiguate an Entity-Id.                      | QUICKBOOKS                                                         |
| `customerUpdate`                                                   | [tenanted.CustomerUpdate](../../models/tenanted/customerupdate.md) | :heavy_check_mark:                                                 | N/A                                                                |                                                                    |