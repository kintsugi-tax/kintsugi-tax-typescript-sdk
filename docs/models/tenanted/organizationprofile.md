# OrganizationProfile

The published organization details singleton.

## Example Usage

```typescript
import { OrganizationProfile } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: OrganizationProfile = {
  organizationDetailsBusinessDetails: {
    businessName: "Acme Inc",
    entityType: "LLC",
    dba: "Acme",
    incorporationState: "DE",
    incorporationCountryCode: "US",
    ein: "12-3456789",
    businessDescription: "Sells software",
    homeStateRegistration: "HS-001",
    naics: "541511",
    firstOperationsDate: new RFCDate("2020-01-15"),
    businessPhone: "+1-415-555-0100",
    businessEmail: "ops@acme.example",
    businessFiscalYearEnd: new RFCDate("2026-12-31"),
    accountingModel: "ACCRUAL",
    businessWebsites: [
      "https://acme.com",
      "https://shop.acme.com",
    ],
  },
  organizationDetailsAddresses: {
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
  },
  organizationDetailsContact: {
    name: "Jane Doe",
    phone: "+1-415-555-0101",
    email: "jane@acme.example",
    dob: new RFCDate("1985-04-12"),
    title: "CEO",
    address1: "456 Oak Ave",
    city: "Oakland",
    state: "CA",
    postalCode: "94607",
    countryCode: "US",
  },
  taxIds: [
    {
      taxId: "12-3456789",
      stateCode: "CA",
      countryCode: "US",
    },
  ],
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `organizationDetailsBusinessDetails`                                                                       | [tenanted.OrganizationDetailsBusinessDetails](../../models/tenanted/organizationdetailsbusinessdetails.md) | :heavy_check_mark:                                                                                         | Identity and non-address business information.                                                             |
| `organizationDetailsAddresses`                                                                             | [tenanted.OrganizationDetailsAddresses](../../models/tenanted/organizationdetailsaddresses.md)             | :heavy_check_mark:                                                                                         | Company, business, and mailing addresses.                                                                  |
| `organizationDetailsContact`                                                                               | [tenanted.OrganizationDetailsContact](../../models/tenanted/organizationdetailscontact.md)                 | :heavy_check_mark:                                                                                         | Primary business contact. SSN and driver's license are not published here.                                 |
| `taxIds`                                                                                                   | [tenanted.OrganizationDetailsTaxId](../../models/tenanted/organizationdetailstaxid.md)[]                   | :heavy_check_mark:                                                                                         | Tax identification numbers registered for the organization.                                                |