# CreateRegistrationRegistrationsPostResponse

## Example Usage

```typescript
import { CreateRegistrationRegistrationsPostResponse } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreateRegistrationRegistrationsPostResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
    ],
    "key1": [],
  },
  result: {
    id: "<id>",
    organizationId: "<id>",
    countryCode: "US",
    stateCode: "CA",
    stateName: "California",
    locality: "DELTA",
    publicRegistrationStatusEnum: "DEREGISTERED",
    publicRegistrationTypeEnum: "EU_OSS",
    publicRegistrationCategoryEnum: "REGULAR",
    publicTaxTypeEnum: "SALES_TAX",
    publicFilingFrequencyEnum: "QUARTERLY",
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
    vda: false,
    doNotFile: true,
    imported: false,
    autoRegistered: true,
    publicExecutedBy: "KINTSUGI",
    publicExecutedBy1: "KINTSUGI",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `headers`                                                                              | Record<string, *string*[]>                                                             | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `result`                                                                               | [tenanted.RegistrationCreateResult](../../models/tenanted/registrationcreateresult.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |