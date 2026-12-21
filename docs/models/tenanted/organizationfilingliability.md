# OrganizationFilingLiability

Tax liability across an organization's counted returns in one currency.

## Example Usage

```typescript
import { OrganizationFilingLiability } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OrganizationFilingLiability = {
  currency: "USD",
  amount: "10.00",
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     | Example                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `currency`                                                                      | [tenanted.PublicCurrencyEnum](../../models/tenanted/publiccurrencyenum.md)      | :heavy_check_mark:                                                              | ISO-4217 currency of the amount, or null for returns that have no currency yet. | USD                                                                             |
| `amount`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | Sum of the tax liability in this currency.                                      | 10.00                                                                           |