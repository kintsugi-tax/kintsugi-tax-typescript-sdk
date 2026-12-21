# TaxItemBuilder

## Example Usage

```typescript
import { TaxItemBuilder } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: TaxItemBuilder = {
  rate: "<value>",
  amount: 1055.23,
  name: "<value>",
  organizationId: "<id>",
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `ruleId`                                                   | *string*                                                   | :heavy_minus_sign:                                         | The rule ID of the tax item                                |
| `rate`                                                     | *v1.Rate*                                                  | :heavy_check_mark:                                         | N/A                                                        |
| `amount`                                                   | *v1.TaxItemBuilderAmount*                                  | :heavy_check_mark:                                         | N/A                                                        |
| `convertedAmount`                                          | *v1.TaxItemBuilderConvertedAmount*                         | :heavy_minus_sign:                                         | N/A                                                        |
| `currency`                                                 | [v1.CurrencyEnum](../../models/v1/currencyenum.md)         | :heavy_minus_sign:                                         | N/A                                                        |
| `destinationCurrency`                                      | [v1.CurrencyEnum](../../models/v1/currencyenum.md)         | :heavy_minus_sign:                                         | N/A                                                        |
| `externalId`                                               | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |
| `name`                                                     | *string*                                                   | :heavy_check_mark:                                         | Deprecated: use `jurisdiction_type` instead                |
| `taxItemTypeEnum`                                          | [v1.TaxItemTypeEnum](../../models/v1/taxitemtypeenum.md)   | :heavy_minus_sign:                                         | N/A                                                        |
| `jurisdictionType`                                         | [v1.JurisdictionType](../../models/v1/jurisdictiontype.md) | :heavy_minus_sign:                                         | N/A                                                        |
| `jurisdictionName`                                         | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |
| `organizationId`                                           | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |