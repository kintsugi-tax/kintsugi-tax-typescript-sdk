# TaxItemRead

## Example Usage

```typescript
import { TaxItemRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: TaxItemRead = {
  rate: "<value>",
  amount: "969.66",
  name: "<value>",
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `ruleId`                                                   | *string*                                                   | :heavy_minus_sign:                                         | The rule ID of the tax item                                |
| `rate`                                                     | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `amount`                                                   | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `convertedAmount`                                          | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |
| `currency`                                                 | [v1.CurrencyEnum](../../models/v1/currencyenum.md)         | :heavy_minus_sign:                                         | N/A                                                        |
| `destinationCurrency`                                      | [v1.CurrencyEnum](../../models/v1/currencyenum.md)         | :heavy_minus_sign:                                         | N/A                                                        |
| `externalId`                                               | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |
| `name`                                                     | *string*                                                   | :heavy_check_mark:                                         | Deprecated: use `jurisdiction_type` instead                |
| `taxItemTypeEnum`                                          | [v1.TaxItemTypeEnum](../../models/v1/taxitemtypeenum.md)   | :heavy_minus_sign:                                         | N/A                                                        |
| `jurisdictionType`                                         | [v1.JurisdictionType](../../models/v1/jurisdictiontype.md) | :heavy_minus_sign:                                         | N/A                                                        |
| `jurisdictionName`                                         | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |