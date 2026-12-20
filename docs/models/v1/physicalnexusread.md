# PhysicalNexusRead

## Example Usage

```typescript
import { PhysicalNexusRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: PhysicalNexusRead = {
  countryCodeEnum: "JO",
  stateCode: "<value>",
  startDate: new RFCDate("2026-04-29"),
  physicalNexusCategory: "MANUFACTURE_OR_PRODUCTION_IN_CANADA",
  id: "<id>",
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `countryCodeEnum`                                                                       | [v1.CountryCodeEnum](../../models/v1/countrycodeenum.md)                                | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `stateCode`                                                                             | *string*                                                                                | :heavy_check_mark:                                                                      | The state or province code in<br/>                            ISO 3166-2 format (e.g., CA). |
| `startDate`                                                                             | [RFCDate](../../types/rfcdate.md)                                                       | :heavy_check_mark:                                                                      | The date when the nexus became<br/>                            effective (YYYY-MM-DD).  |
| `endDate`                                                                               | [RFCDate](../../types/rfcdate.md)                                                       | :heavy_minus_sign:                                                                      | The date when the<br/>                                        nexus ended, if applicable. |
| `physicalNexusCategory`                                                                 | [v1.PhysicalNexusCategory](../../models/v1/physicalnexuscategory.md)                    | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `externalId`                                                                            | *string*                                                                                | :heavy_minus_sign:                                                                      | Optional<br/>                                        external identifier for the nexus. |
| `physicalNexusSource`                                                                   | [v1.PhysicalNexusSource](../../models/v1/physicalnexussource.md)                        | :heavy_minus_sign:                                                                      | N/A                                                                                     |
| `street1`                                                                               | *string*                                                                                | :heavy_minus_sign:                                                                      | Primary street address for the physical presence location.                              |
| `street2`                                                                               | *string*                                                                                | :heavy_minus_sign:                                                                      | Additional street address details, such as suite or unit number.                        |
| `city`                                                                                  | *string*                                                                                | :heavy_minus_sign:                                                                      | City of the physical presence location.                                                 |
| `postalCode`                                                                            | *string*                                                                                | :heavy_minus_sign:                                                                      | ZIP or postal code of the physical presence location.                                   |
| `id`                                                                                    | *string*                                                                                | :heavy_check_mark:                                                                      | The unique identifier for the physical nexus.                                           |