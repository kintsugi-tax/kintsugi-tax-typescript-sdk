# RegistrationJurisdictionOptionRead

One distinct (country, state) jurisdiction for listings and filters.

## Example Usage

```typescript
import { RegistrationJurisdictionOptionRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: RegistrationJurisdictionOptionRead = {
  countryCode: "JE",
  stateCode: "<value>",
  stateName: "<value>",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `countryCode`                                                 | *string*                                                      | :heavy_check_mark:                                            | ISO 3166-1 alpha-2 country code (e.g. US, DE).                |
| `stateCode`                                                   | *string*                                                      | :heavy_check_mark:                                            | State or province code (may be empty for country-level rows). |
| `stateName`                                                   | *string*                                                      | :heavy_check_mark:                                            | Display name for the state or province.                       |