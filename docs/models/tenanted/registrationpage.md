# RegistrationPage

A keyset-paginated page of registrations.

## Example Usage

```typescript
import { RegistrationPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: RegistrationPage = {
  items: [
    {
      id: "<id>",
      organizationId: "<id>",
      countryCode: "US",
      stateCode: "CA",
      stateName: "California",
      locality: "DELTA",
      publicRegistrationStatusEnum: "DEREGISTERING",
      publicRegistrationTypeEnum: "EU_OSS",
      publicRegistrationCategoryEnum: "DEREGISTRATION",
      publicTaxTypeEnum: "USE_TAX",
      publicFilingFrequencyEnum: "QUARTERLY_PREPAYMENT",
      filingFrequencyEffectiveDate: new RFCDate("2027-01-01"),
      registrationDate: new RFCDate("2026-01-01"),
      createFilingsFrom: new RFCDate("2026-01-01"),
      registrationRequested: new Date("2026-07-28T12:00:00Z"),
      registrationCompleted: new Date("2026-07-28T12:00:00Z"),
      deregistrationRequested: new Date("2026-07-28T12:00:00Z"),
      deregistrationCompleted: new Date("2026-07-28T12:00:00Z"),
      deregistrationClosureDate: new RFCDate("2026-02-15"),
      deregistrationAcknowledgedAt: new Date("2026-07-28T12:00:00Z"),
      registrationEmail: "tax@example.com",
      salesTaxId: "123-456789",
      iorDate: new RFCDate("2026-01-01"),
      ossMemberStateOfIdentificationCode: "IE",
      filingWebsiteUrl: "https://onlineservices.cdtfa.ca.gov/",
      amountFees: "150.00",
      vda: true,
      doNotFile: false,
      imported: true,
      autoRegistered: false,
      publicExecutedBy: "PARTNER",
      publicExecutedBy1: "PARTNER",
    },
  ],
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                             | [tenanted.Registration](../../models/tenanted/registration.md)[]                                                    | :heavy_check_mark:                                                                                                  | The registrations on this page.                                                                                     |
| `nextCursor`                                                                                                        | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the next page. `null` when this is the last page. Send it back as `cursor`; do not parse it.      |
| `previousCursor`                                                                                                    | *string*                                                                                                            | :heavy_minus_sign:                                                                                                  | Opaque cursor for the previous page. `null` when this is the first page. Send it back as `cursor`; do not parse it. |
| `hasMore`                                                                                                           | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists after this one.                                                                               |
| `hasPrevious`                                                                                                       | *boolean*                                                                                                           | :heavy_minus_sign:                                                                                                  | Whether a page exists before this one.                                                                              |