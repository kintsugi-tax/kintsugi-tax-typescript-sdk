# AddressValidationResult

The outcome of validating one address.

Field-equivalent to the legacy `/address_validation/search` response: the address as
submitted, the standardized and enriched version of it, whether it verified, and which
fields validation added or corrected.

## Example Usage

```typescript
import { AddressValidationResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: AddressValidationResult = {
  publicAddress: {
    countryCode: "US",
  },
  publicAddress1: {
    countryCode: "US",
  },
  publicAddressStatusEnum: "UNVERIFIED",
  enrichedFields: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                                                                                              | Type                                                                                                                                                                               | Required                                                                                                                                                                           | Description                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `publicAddress`                                                                                                                                                                    | [tenanted.PublicAddress](../../models/tenanted/publicaddress.md)                                                                                                                   | :heavy_check_mark:                                                                                                                                                                 | A postal address, as submitted or as standardized by validation.                                                                                                                   |
| `publicAddress1`                                                                                                                                                                   | [tenanted.PublicAddress](../../models/tenanted/publicaddress.md)                                                                                                                   | :heavy_check_mark:                                                                                                                                                                 | A postal address, as submitted or as standardized by validation.                                                                                                                   |
| `publicAddressStatusEnum`                                                                                                                                                          | [tenanted.PublicAddressStatusEnum](../../models/tenanted/publicaddressstatusenum.md)                                                                                               | :heavy_check_mark:                                                                                                                                                                 | Whether an address has been validated.<br/><br/>An unvalidated address can resolve to the wrong jurisdiction, so this is worth<br/>checking before treating the tax on a transaction as final. |
| `enrichedFields`                                                                                                                                                                   | *string*[]                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                 | Names of the fields validation added or corrected on the standardized address. Empty when nothing was enriched.                                                                    |