# TaxEstimate

An estimate of the tax due on a transaction.

## Example Usage

```typescript
import { TaxEstimate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: TaxEstimate = {
  organizationId: "<id>",
  externalId: "<id>",
  date: new Date("2026-07-28T12:00:00Z"),
  publicCurrencyEnum: "USD",
  hasActiveRegistration: true,
  taxableAmount: "10.00",
  totalTaxAmount: "10.00",
  taxRate: "0.082500000",
  addresses: [
    {
      publicEstimateAddressTypeEnum: "SHIP_FROM",
      publicEstimateAddressStatusEnum: "UNVERIFIABLE",
      phone: "770.349.6803 x2515",
      street1: "<value>",
      street2: "<value>",
      city: "North Guillermoberg",
      county: "Gwent",
      state: "Indiana",
      postalCode: "00720-2347",
      countryCode: "US",
      fullAddress: "<value>",
      isUnincorporated: false,
    },
  ],
  transactionItems: [],
};
```

## Fields

| Field                                                                                                                         | Type                                                                                                                          | Required                                                                                                                      | Description                                                                                                                   | Example                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `organizationId`                                                                                                              | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Organization the estimate was computed for. Send it as `Organization-Id` to target the same organization again.               |                                                                                                                               |
| `externalId`                                                                                                                  | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Your identifier for the transaction, as supplied.                                                                             |                                                                                                                               |
| `date`                                                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                 | :heavy_check_mark:                                                                                                            | Date the transaction was priced against.                                                                                      | 2026-07-28T12:00:00Z                                                                                                          |
| `publicCurrencyEnum`                                                                                                          | [tenanted.PublicCurrencyEnum](../../models/tenanted/publiccurrencyenum.md)                                                    | :heavy_check_mark:                                                                                                            | ISO-4217 currency code. Pair with a monetary amount on the same object.                                                       | USD                                                                                                                           |
| `hasActiveRegistration`                                                                                                       | *boolean*                                                                                                                     | :heavy_check_mark:                                                                                                            | Whether an active registration covers the destination jurisdiction. When false, no tax is due and every amount below is zero. | true                                                                                                                          |
| `taxableAmount`                                                                                                               | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Total across all lines that tax was charged on.                                                                               | 10.00                                                                                                                         |
| `totalTaxAmount`                                                                                                              | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Total tax due on the transaction.                                                                                             | 10.00                                                                                                                         |
| `taxRate`                                                                                                                     | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Combined effective rate across the transaction, as a fraction of the taxable amount.                                          | 0.082500000                                                                                                                   |
| `addresses`                                                                                                                   | [tenanted.TaxEstimateAddress](../../models/tenanted/taxestimateaddress.md)[]                                                  | :heavy_check_mark:                                                                                                            | The addresses as validated, with the status of each.                                                                          |                                                                                                                               |
| `transactionItems`                                                                                                            | [tenanted.TaxEstimateItem](../../models/tenanted/taxestimateitem.md)[]                                                        | :heavy_check_mark:                                                                                                            | Each line with the tax due on it.                                                                                             |                                                                                                                               |