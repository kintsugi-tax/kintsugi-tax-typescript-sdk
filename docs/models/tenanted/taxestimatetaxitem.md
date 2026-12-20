# TaxEstimateTaxItem

One jurisdiction's tax on a line.

## Example Usage

```typescript
import { TaxEstimateTaxItem } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TaxEstimateTaxItem = {
  name: "State Tax",
  rate: "0.082500000",
  amount: "8.25",
  exempt: false,
  exemptReason: "PRODUCT_EXEMPT",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `name`                                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | Name of the tax applied.                                                                       | State Tax                                                                                      |
| `rate`                                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | Rate applied, as a fraction.                                                                   | 0.082500000                                                                                    |
| `amount`                                                                                       | *string*                                                                                       | :heavy_check_mark:                                                                             | Tax due for this jurisdiction on this line.                                                    | 8.25                                                                                           |
| `exempt`                                                                                       | *boolean*                                                                                      | :heavy_check_mark:                                                                             | Whether this tax was suppressed as exempt.                                                     |                                                                                                |
| `exemptReason`                                                                                 | [tenanted.PublicEstimateTaxOutcomeEnum](../../models/tenanted/publicestimatetaxoutcomeenum.md) | :heavy_check_mark:                                                                             | Why this tax came out as it did. `null` when the rules returned no outcome to report.          |                                                                                                |