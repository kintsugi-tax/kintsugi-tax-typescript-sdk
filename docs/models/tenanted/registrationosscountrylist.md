# RegistrationOssCountryList

The EU member states an OSS registration covers.

## Example Usage

```typescript
import { RegistrationOssCountryList } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: RegistrationOssCountryList = {
  ossCountries: [
    {
      id: "<id>",
      countryCode: "DE",
      effectiveDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      publicOssCountryStatusEnum: "ACTIVE",
    },
  ],
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `ossCountries`                                                                                            | [tenanted.RegistrationOssCountry](../../models/tenanted/registrationosscountry.md)[]                      | :heavy_check_mark:                                                                                        | EU member states covered by this OSS registration. Empty for a registration that is not an EU OSS scheme. |