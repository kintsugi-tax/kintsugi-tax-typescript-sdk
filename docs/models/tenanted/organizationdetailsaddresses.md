# OrganizationDetailsAddresses

Company, business, and mailing addresses.

## Example Usage

```typescript
import { OrganizationDetailsAddresses } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OrganizationDetailsAddresses = {
  organizationDetailsCompanyAddress: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
  },
  organizationDetailsAddress: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
  },
  organizationDetailsAddress1: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `organizationDetailsCompanyAddress`                                                                      | [tenanted.OrganizationDetailsCompanyAddress](../../models/tenanted/organizationdetailscompanyaddress.md) | :heavy_check_mark:                                                                                       | Legal / company address, including unincorporated-city flag.                                             |
| `organizationDetailsAddress`                                                                             | [tenanted.OrganizationDetailsAddress](../../models/tenanted/organizationdetailsaddress.md)               | :heavy_check_mark:                                                                                       | A postal address on the organization details.                                                            |
| `organizationDetailsAddress1`                                                                            | [tenanted.OrganizationDetailsAddress](../../models/tenanted/organizationdetailsaddress.md)               | :heavy_check_mark:                                                                                       | A postal address on the organization details.                                                            |