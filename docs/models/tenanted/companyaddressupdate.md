# CompanyAddressUpdate

Company / legal address. Omitted fields are unchanged; sent fields are written.

Null clears only fields documented as nullable; null on any other field is a 422.

## Example Usage

```typescript
import { CompanyAddressUpdate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: CompanyAddressUpdate = {
  address1: "123 Main St",
  address2: "Suite 100",
  city: "San Francisco",
  state: "CA",
  postalCode: "94105",
  countryCode: "US",
  cityIsUnincorporated: false,
};
```

## Fields

| Field                                                                               | Type                                                                                | Required                                                                            | Description                                                                         | Example                                                                             |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `address1`                                                                          | *string*                                                                            | :heavy_minus_sign:                                                                  | First address line. Send null to clear it.                                          | 123 Main St                                                                         |
| `address2`                                                                          | *string*                                                                            | :heavy_minus_sign:                                                                  | Second address line. Send null to clear it.                                         | Suite 100                                                                           |
| `city`                                                                              | *string*                                                                            | :heavy_minus_sign:                                                                  | City or locality.                                                                   | San Francisco                                                                       |
| `state`                                                                             | *string*                                                                            | :heavy_minus_sign:                                                                  | State or province code.                                                             | CA                                                                                  |
| `postalCode`                                                                        | *string*                                                                            | :heavy_minus_sign:                                                                  | Postal or ZIP code.                                                                 | 94105                                                                               |
| `countryCode`                                                                       | *string*                                                                            | :heavy_minus_sign:                                                                  | ISO 3166-1 alpha-2 country code, such as `US`, `CA` or `GB`. Send null to clear it. | US                                                                                  |
| `cityIsUnincorporated`                                                              | *boolean*                                                                           | :heavy_minus_sign:                                                                  | True when the city is an unincorporated place.                                      | false                                                                               |