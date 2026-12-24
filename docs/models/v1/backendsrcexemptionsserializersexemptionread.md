# BackendSrcExemptionsSerializersExemptionRead

## Example Usage

```typescript
import { BackendSrcExemptionsSerializersExemptionRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: BackendSrcExemptionsSerializersExemptionRead = {
  startDate: new RFCDate("2025-08-29"),
  id: "<id>",
  exemptionType: "mpu_regular_one_time_purchase",
  exemptionStatus: "DEACTIVATED",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `countryCode`                                                                                | [v1.CountryCodeEnum](../../models/v1/countrycodeenum.md)                                     | :heavy_minus_sign:                                                                           | Country code in ISO 3166-1 alpha-2 format (e.g., 'US')                                       |
| `jurisdiction`                                                                               | *string*                                                                                     | :heavy_minus_sign:                                                                           | The jurisdiction identifier for the exemption                                                |
| `startDate`                                                                                  | [RFCDate](../../types/rfcdate.md)                                                            | :heavy_check_mark:                                                                           | Start date for the exemption validity period (YYYY-MM-DD format)                             |
| `endDate`                                                                                    | [RFCDate](../../types/rfcdate.md)                                                            | :heavy_minus_sign:                                                                           | End date for the exemption validity period (YYYY-MM-DD format)                               |
| `transactionId`                                                                              | *string*                                                                                     | :heavy_minus_sign:                                                                           | Unique identifier for the transaction, if applicable                                         |
| `reseller`                                                                                   | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | Indicates whether the exemption is for a reseller                                            |
| `fein`                                                                                       | *string*                                                                                     | :heavy_minus_sign:                                                                           | Federal Employer Identification Number                                                       |
| `salesTaxId`                                                                                 | *string*                                                                                     | :heavy_minus_sign:                                                                           | Sales tax ID for the exemption                                                               |
| `id`                                                                                         | *string*                                                                                     | :heavy_check_mark:                                                                           | Unique identifier for the exemption                                                          |
| `customer`                                                                                   | [v1.CustomerRead](../../models/v1/customerread.md)                                           | :heavy_minus_sign:                                                                           | Details of the customer associated with the exemption                                        |
| `attachment`                                                                                 | [v1.AttachmentRead](../../models/v1/attachmentread.md)[]                                     | :heavy_minus_sign:                                                                           | List of attachments related to the exemption                                                 |
| `exemptionType`                                                                              | [v1.ExemptionType](../../models/v1/exemptiontype.md)                                         | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `certificateType`                                                                            | *string*                                                                                     | :heavy_minus_sign:                                                                           | Partial-exemption certificate form code. Null when the exemption is not a partial exemption. |
| `exemptionStatus`                                                                            | [v1.ExemptionStatus](../../models/v1/exemptionstatus.md)                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |