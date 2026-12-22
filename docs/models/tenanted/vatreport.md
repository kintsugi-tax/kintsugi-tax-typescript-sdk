# VatReport

A VAT return report for one filing, laid out by return-form box.

## Example Usage

```typescript
import { VatReport } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: VatReport = {
  filingId: "<id>",
  organizationId: "<id>",
  countryCode: "US",
  returnForm: "<value>",
  returnFormLabel: "<value>",
  filingEntityRegistrationNumber: null,
  periodStart: new RFCDate("2024-01-15"),
  periodEnd: new RFCDate("2025-07-25"),
  currency: "Metical",
  sections: [],
  vatReturnSummary: {
    totalOutputVat: "10.00",
    totalInputVat: "10.00",
    netVatPayable: "10.00",
    totalSalesExVat: "10.00",
    totalPurchasesExVat: "10.00",
  },
  ossDestinations: [
    {
      countryCode: "DE",
      countryName: "<value>",
      taxableAmount: "10.00",
      vatRate: "0.082500000",
      vatAmount: "10.00",
    },
  ],
  limitations: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                                                             | Type                                                                                                                                              | Required                                                                                                                                          | Description                                                                                                                                       | Example                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `filingId`                                                                                                                                        | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | Id of the filing the report covers.                                                                                                               |                                                                                                                                                   |
| `organizationId`                                                                                                                                  | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | Id of the organization that owns it.                                                                                                              |                                                                                                                                                   |
| `countryCode`                                                                                                                                     | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | ISO 3166-1 alpha-2 country code of the filing's country, such as `US`, `CA` or `GB`. `ZZ_EU` for an EU-wide filing, such as a Poland IOSS return. | US                                                                                                                                                |
| `returnForm`                                                                                                                                      | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | Return form the boxes follow, for example `CA_BC_PST`.                                                                                            |                                                                                                                                                   |
| `returnFormLabel`                                                                                                                                 | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | Display name of the return form.                                                                                                                  |                                                                                                                                                   |
| `filingEntityRegistrationNumber`                                                                                                                  | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | VAT registration number of the filing entity, or null when the filing has no registration number.                                                 |                                                                                                                                                   |
| `periodStart`                                                                                                                                     | [RFCDate](../../types/rfcdate.md)                                                                                                                 | :heavy_check_mark:                                                                                                                                | First day of the filing period.                                                                                                                   |                                                                                                                                                   |
| `periodEnd`                                                                                                                                       | [RFCDate](../../types/rfcdate.md)                                                                                                                 | :heavy_check_mark:                                                                                                                                | Last day of the filing period.                                                                                                                    |                                                                                                                                                   |
| `currency`                                                                                                                                        | *string*                                                                                                                                          | :heavy_check_mark:                                                                                                                                | ISO-4217 code every amount is in.                                                                                                                 |                                                                                                                                                   |
| `sections`                                                                                                                                        | [tenanted.VatReturnSection](../../models/tenanted/vatreturnsection.md)[]                                                                          | :heavy_check_mark:                                                                                                                                | Return-form sections.                                                                                                                             |                                                                                                                                                   |
| `vatReturnSummary`                                                                                                                                | [tenanted.VatReturnSummary](../../models/tenanted/vatreturnsummary.md)                                                                            | :heavy_check_mark:                                                                                                                                | Totals across the whole VAT return.                                                                                                               |                                                                                                                                                   |
| `ossDestinations`                                                                                                                                 | [tenanted.OssDestinationCountry](../../models/tenanted/ossdestinationcountry.md)[]                                                                | :heavy_minus_sign:                                                                                                                                | VAT owed per EU destination country. Null when the return has no cross-border sales to break down.                                                |                                                                                                                                                   |
| `limitations`                                                                                                                                     | *string*[]                                                                                                                                        | :heavy_check_mark:                                                                                                                                | Known limits of how the boxes are calculated.                                                                                                     |                                                                                                                                                   |