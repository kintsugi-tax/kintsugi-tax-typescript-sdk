# CreditCreate

The request body to create a credit against a registration.

## Example Usage

```typescript
import { CreditCreate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreditCreate = {
  registrationId: "<id>",
  amount: "100.00",
  endDate: new RFCDate("2026-12-31"),
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            | Example                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `registrationId`                                                                                                       | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | The registration to hold the credit against.                                                                           |                                                                                                                        |
| `amount`                                                                                                               | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | The credit's face value, as a decimal string.                                                                          | 100.00                                                                                                                 |
| `ossRegistrationCountryId`                                                                                             | *string*                                                                                                               | :heavy_minus_sign:                                                                                                     | The EU OSS member-state enrollment the credit applies to. Required for an EU OSS registration; leave `null` otherwise. |                                                                                                                        |
| `endDate`                                                                                                              | [RFCDate](../../types/rfcdate.md)                                                                                      | :heavy_minus_sign:                                                                                                     | Date the credit expires, as YYYY-MM-DD. `null` for a credit that does not expire.                                      | 2026-12-31                                                                                                             |
| `comment`                                                                                                              | *string*                                                                                                               | :heavy_minus_sign:                                                                                                     | An optional free-text note stored with the credit.                                                                     |                                                                                                                        |