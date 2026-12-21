# RegistrationJurisdictionList

The distinct jurisdictions in scope, for building a registration filter.

## Example Usage

```typescript
import { RegistrationJurisdictionList } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: RegistrationJurisdictionList = {
  jurisdictions: [
    {
      countryCode: "US",
      stateCode: "CA",
      stateName: "California",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                    | Type                                                                                                                                                     | Required                                                                                                                                                 | Description                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `jurisdictions`                                                                                                                                          | [tenanted.RegistrationJurisdiction](../../models/tenanted/registrationjurisdiction.md)[]                                                                 | :heavy_check_mark:                                                                                                                                       | Distinct country/state jurisdictions across the organizations in scope, ordered by country then state. Streamlined Sales Tax registrations are excluded. |