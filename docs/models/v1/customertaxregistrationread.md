# CustomerTaxRegistrationRead

## Example Usage

```typescript
import { CustomerTaxRegistrationRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: CustomerTaxRegistrationRead = {
  id: "<id>",
  customerId: "<id>",
  countryCodeEnum: "IQ",
  customerTaxTypeEnum: "rst",
  taxId: "<id>",
  isValid: true,
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `id`                                                             | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `customerId`                                                     | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `countryCodeEnum`                                                | [v1.CountryCodeEnum](../../models/v1/countrycodeenum.md)         | :heavy_check_mark:                                               | N/A                                                              |
| `customerTaxTypeEnum`                                            | [v1.CustomerTaxTypeEnum](../../models/v1/customertaxtypeenum.md) | :heavy_check_mark:                                               | Enum for customer tax registration types.                        |
| `taxId`                                                          | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `isValid`                                                        | *boolean*                                                        | :heavy_check_mark:                                               | N/A                                                              |