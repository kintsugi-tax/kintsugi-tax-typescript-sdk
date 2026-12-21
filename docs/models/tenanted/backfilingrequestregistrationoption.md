# BackFilingRequestRegistrationOption

A registration eligible for a back-filing request and its open periods.

## Example Usage

```typescript
import { BackFilingRequestRegistrationOption } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: BackFilingRequestRegistrationOption = {
  organizationId: "<id>",
  registrationId: "<id>",
  stateCode: "<value>",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `organizationId`                                                                                                   | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | Organization the registration belongs to. Present so a portfolio-wide caller can attribute each option to its org. |
| `registrationId`                                                                                                   | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | The eligible registration's id.                                                                                    |
| `stateCode`                                                                                                        | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | The registration's state/jurisdiction code.                                                                        |
| `remittanceTag`                                                                                                    | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | P&I remittance timing tag, if known.                                                                               |
| `periods`                                                                                                          | [tenanted.BackFilingRequestPeriod](../../models/tenanted/backfilingrequestperiod.md)[]                             | :heavy_minus_sign:                                                                                                 | The open periods eligible for back-filing.                                                                         |