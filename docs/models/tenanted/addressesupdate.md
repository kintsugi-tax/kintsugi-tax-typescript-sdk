# AddressesUpdate

Any subset of company / business / mailing addresses.

## Example Usage

```typescript
import { AddressesUpdate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: AddressesUpdate = {
  company: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
    cityIsUnincorporated: false,
  },
  business: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
  },
  mailing: {
    address1: "123 Main St",
    address2: "Suite 100",
    city: "San Francisco",
    state: "CA",
    postalCode: "94105",
    countryCode: "US",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `company`                                                                      | [tenanted.CompanyAddressUpdate](../../models/tenanted/companyaddressupdate.md) | :heavy_minus_sign:                                                             | Legal / company address. Absent means no change.                               |
| `business`                                                                     | [tenanted.AddressUpdate](../../models/tenanted/addressupdate.md)               | :heavy_minus_sign:                                                             | Primary business address. Absent means no change.                              |
| `mailing`                                                                      | [tenanted.AddressUpdate](../../models/tenanted/addressupdate.md)               | :heavy_minus_sign:                                                             | Mailing address. Absent means no change.                                       |