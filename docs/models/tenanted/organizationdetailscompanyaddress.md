# OrganizationDetailsCompanyAddress

Legal / company address, including unincorporated-city flag.

## Example Usage

```typescript
import { OrganizationDetailsCompanyAddress } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OrganizationDetailsCompanyAddress = {
  address1: "123 Main St",
  address2: "Suite 100",
  city: "San Francisco",
  state: "CA",
  postalCode: "94105",
  countryCode: "US",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      | Example                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `address1`                                                                       | *string*                                                                         | :heavy_minus_sign:                                                               | First address line, or null when unset.                                          | 123 Main St                                                                      |
| `address2`                                                                       | *string*                                                                         | :heavy_minus_sign:                                                               | Second address line, or null when unset.                                         | Suite 100                                                                        |
| `city`                                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | City, or null when unset.                                                        | San Francisco                                                                    |
| `state`                                                                          | *string*                                                                         | :heavy_minus_sign:                                                               | State or province code, or null when unset.                                      | CA                                                                               |
| `postalCode`                                                                     | *string*                                                                         | :heavy_minus_sign:                                                               | Postal or ZIP code, or null when unset.                                          | 94105                                                                            |
| `countryCode`                                                                    | *string*                                                                         | :heavy_minus_sign:                                                               | ISO 3166-1 alpha-2 country code, such as `US`, `CA` or `GB`, or null when unset. | US                                                                               |
| `cityIsUnincorporated`                                                           | *boolean*                                                                        | :heavy_minus_sign:                                                               | True when the city is an unincorporated place.                                   | false                                                                            |