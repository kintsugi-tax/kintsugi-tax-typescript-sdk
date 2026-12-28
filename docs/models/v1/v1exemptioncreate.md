# V1ExemptionCreate

``POST /v1/exemptions`` body. MPU writes stay on the tenanted API.

## Example Usage

```typescript
import { V1ExemptionCreate } from "@kintsugi-tax/tax-platform-sdk/models/v1";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: V1ExemptionCreate = {
  exemptionType: "mpu_blanket",
  startDate: new RFCDate("2025-11-24"),
  customerId: "<id>",
  fein: "<value>",
  salesTaxId: "<id>",
  exemptionStatus: "EXPIRED",
};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `exemptionType`                                                                                             | [v1.ExemptionType](../../models/v1/exemptiontype.md)                                                        | :heavy_check_mark:                                                                                          | N/A                                                                                                         |
| `jurisdiction`                                                                                              | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | The jurisdiction identifier for the exemption                                                               |
| `countryCode`                                                                                               | [v1.CountryCodeEnum](../../models/v1/countrycodeenum.md)                                                    | :heavy_minus_sign:                                                                                          | Country code in ISO 3166-1 alpha-2 format (e.g., 'US')                                                      |
| `startDate`                                                                                                 | [RFCDate](../../types/rfcdate.md)                                                                           | :heavy_check_mark:                                                                                          | Start date for the exemption validity period (YYYY-MM-DD format)                                            |
| `endDate`                                                                                                   | [RFCDate](../../types/rfcdate.md)                                                                           | :heavy_minus_sign:                                                                                          | End date for the exemption validity period (YYYY-MM-DD format)                                              |
| `customerId`                                                                                                | *string*                                                                                                    | :heavy_check_mark:                                                                                          | Unique identifier for the customer associated with the exemption                                            |
| `transactionId`                                                                                             | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Unique identifier for the transaction, if applicable                                                        |
| `reseller`                                                                                                  | *boolean*                                                                                                   | :heavy_minus_sign:                                                                                          | Indicates whether the exemption is for a reseller                                                           |
| `fein`                                                                                                      | *string*                                                                                                    | :heavy_check_mark:                                                                                          | Federal Employer Identification Number                                                                      |
| `salesTaxId`                                                                                                | *string*                                                                                                    | :heavy_check_mark:                                                                                          | Sales tax ID for the exemption                                                                              |
| `exemptionStatus`                                                                                           | [v1.ExemptionStatus](../../models/v1/exemptionstatus.md)                                                    | :heavy_check_mark:                                                                                          | N/A                                                                                                         |
| `certificateType`                                                                                           | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Partial-exemption certificate form code. Required when exemption_type is partial; must be absent otherwise. |