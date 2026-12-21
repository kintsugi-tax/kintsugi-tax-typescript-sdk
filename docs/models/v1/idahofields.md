# IdahoFields

State-specific fields for Idaho TAP portal registration import.

## Example Usage

```typescript
import { IdahoFields } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: IdahoFields = {
  idahoRegistrationType: "SALES_TAX",
  businessName: "<value>",
  salesTaxId: "<id>",
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `idahoRegistrationType`                                                  | [v1.IdahoRegistrationType](../../models/v1/idahoregistrationtype.md)     | :heavy_check_mark:                                                       | N/A                                                                      |
| `mfaCompleted`                                                           | *boolean*                                                                | :heavy_minus_sign:                                                       | Whether the customer has completed MFA setup in their Idaho tax account. |
| `businessName`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | Business name as registered with the Idaho State Tax Commission.         |
| `salesTaxId`                                                             | *string*                                                                 | :heavy_check_mark:                                                       | Idaho State Tax ID.                                                      |
| `accessCode`                                                             | *string*                                                                 | :heavy_minus_sign:                                                       | Customers add this in registration credentials after the Idaho           |