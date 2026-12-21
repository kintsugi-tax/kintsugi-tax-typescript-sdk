# AlabamaFields

State-specific fields for Alabama registration import.

Values are plaintext in API request/response models. Before persistence,
``access_code`` and ``third_party_password`` are encrypted with
``kintsugi_encrypt`` (see ``finalize_jurisdiction_specific_fields_for_storage``).

## Example Usage

```typescript
import { AlabamaFields } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: AlabamaFields = {
  alabamaRegistrationType: "SIMPLIFIED_SELLERS_USE_TAX",
  businessName: "<value>",
  signOnId: "<id>",
  accessCode: "<value>",
  thirdPartyPassword: "<value>",
  salesTaxId: "<id>",
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `alabamaRegistrationType`                                                                   | [v1.AlabamaRegistrationType](../../models/v1/alabamaregistrationtype.md)                    | :heavy_check_mark:                                                                          | N/A                                                                                         |
| `businessName`                                                                              | *string*                                                                                    | :heavy_check_mark:                                                                          | Business name as registered with the state of Alabama.                                      |
| `signOnId`                                                                                  | *string*                                                                                    | :heavy_check_mark:                                                                          | Alabama Sign On ID used to access My Alabama Taxes (MAT).                                   |
| `accessCode`                                                                                | *string*                                                                                    | :heavy_check_mark:                                                                          | Alabama Access Code used to access My Alabama Taxes (MAT).                                  |
| `thirdPartyPassword`                                                                        | *string*                                                                                    | :heavy_check_mark:                                                                          | Third-party password for Kintsugi access to My Alabama Taxes (MAT).                         |
| `mfaCompleted`                                                                              | *boolean*                                                                                   | :heavy_minus_sign:                                                                          | Whether the customer has completed MFA setup in their Alabama tax account.                  |
| `salesTaxId`                                                                                | *string*                                                                                    | :heavy_check_mark:                                                                          | Alabama state-issued sales tax account number (Department of Revenue).                      |
| `localTaxId`                                                                                | *string*                                                                                    | :heavy_minus_sign:                                                                          | Local tax account or permit ID used for Alabama local sales tax (e.g. county or municipal). |