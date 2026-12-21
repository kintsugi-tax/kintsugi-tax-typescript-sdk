# OrganizationDetailsPatch

Partial update. Omitted sections and fields are unchanged. Unknown fields rejected.

## Example Usage

```typescript
import { OrganizationDetailsPatch } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: OrganizationDetailsPatch = {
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
  addresses: null,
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
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `businessDetails`                                                                | [tenanted.BusinessDetailsUpdate](../../models/tenanted/businessdetailsupdate.md) | :heavy_minus_sign:                                                               | Identity and non-address business fields. Absent means no change.                |
| `addresses`                                                                      | [tenanted.AddressesUpdate](../../models/tenanted/addressesupdate.md)             | :heavy_minus_sign:                                                               | Company, business, and/or mailing addresses. Absent means no change.             |
| `contact`                                                                        | [tenanted.ContactUpdate](../../models/tenanted/contactupdate.md)                 | :heavy_minus_sign:                                                               | Primary business contact (no SSN or driver's license). Absent means no change.   |