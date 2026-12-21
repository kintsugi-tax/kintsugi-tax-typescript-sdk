# PatchOrganizationDetailsRequest

## Example Usage

```typescript
import { PatchOrganizationDetailsRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: PatchOrganizationDetailsRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  organizationDetailsPatch: {
    businessDetails: {
      businessName: "Acme Inc",
      publicEntityTypeEnum: "LLC",
      dba: "Acme",
      incorporationState: "DE",
      incorporationCountryCode: "US",
      ein: "12-3456789",
      businessDescription: "Sells software",
      firstOperationsDate: new RFCDate("2020-01-15"),
      taxId: "12-3456789",
      homeStateRegistration: "HS-001",
      naics: "541511",
      businessPhone: "+1-415-555-0100",
      businessEmail: "ops@acme.example",
      businessFiscalYearEnd: new RFCDate("2026-12-31"),
      publicAccountingModelEnum: "ACCRUAL",
      businessWebsites: [
        "acme.com",
        "https://shop.acme.com",
      ],
    },
    addresses: {
      company: {
        address1: "123 Main St",
        address2: "Suite 100",
        city: "San Francisco",
        state: "CA",
        postalCode: "94105",
        countryCode: "US",
        cityIsUnincorporated: false,
      },
      business: {
        address1: "123 Main St",
        address2: "Suite 100",
        city: "San Francisco",
        state: "CA",
        postalCode: "94105",
        countryCode: "US",
      },
      mailing: {
        address1: "123 Main St",
        address2: "Suite 100",
        city: "San Francisco",
        state: "CA",
        postalCode: "94105",
        countryCode: "US",
      },
    },
    contact: {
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
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `apiVersion`                                                                           | [RFCDate](../../types/rfcdate.md)                                                      | :heavy_minus_sign:                                                                     | N/A                                                                                    |                                                                                        |
| `organizationId`                                                                       | *string*                                                                               | :heavy_minus_sign:                                                                     | Target organization id (Organization-Id selector).                                     | orgn_12345                                                                             |
| `connectionId`                                                                         | *string*                                                                               | :heavy_minus_sign:                                                                     | Target connection id; resolves to its organization.                                    | conn_12345                                                                             |
| `entityId`                                                                             | *string*                                                                               | :heavy_minus_sign:                                                                     | Platform entity id; resolves to a connection's organization.                           | realm_12345                                                                            |
| `entitySource`                                                                         | *string*                                                                               | :heavy_minus_sign:                                                                     | Optional source to disambiguate an Entity-Id.                                          | QUICKBOOKS                                                                             |
| `organizationDetailsPatch`                                                             | [tenanted.OrganizationDetailsPatch](../../models/tenanted/organizationdetailspatch.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |