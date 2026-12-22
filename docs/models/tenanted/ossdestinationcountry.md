# OssDestinationCountry

VAT owed to one EU destination country, or to one rate line of it on an IOSS return.

## Example Usage

```typescript
import { OssDestinationCountry } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OssDestinationCountry = {
  countryCode: "DE",
  countryName: "<value>",
  taxableAmount: "10.00",
  vatRate: "0.082500000",
  vatAmount: "10.00",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          | Example                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `countryCode`                                                                        | *string*                                                                             | :heavy_check_mark:                                                                   | ISO 3166-1 alpha-2 country code of the EU destination country, such as `DE` or `FR`. | DE                                                                                   |
| `countryName`                                                                        | *string*                                                                             | :heavy_check_mark:                                                                   | Name of the destination country.                                                     |                                                                                      |
| `taxableAmount`                                                                      | *string*                                                                             | :heavy_check_mark:                                                                   | Taxable sales to the country.                                                        | 10.00                                                                                |
| `vatRate`                                                                            | *string*                                                                             | :heavy_check_mark:                                                                   | VAT rate applied, as a fraction.                                                     | 0.082500000                                                                          |
| `vatAmount`                                                                          | *string*                                                                             | :heavy_check_mark:                                                                   | VAT owed to the country.                                                             | 10.00                                                                                |