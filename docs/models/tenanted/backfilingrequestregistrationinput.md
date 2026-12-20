# BackFilingRequestRegistrationInput

A registration and the periods to back-file under it.

## Example Usage

```typescript
import { BackFilingRequestRegistrationInput } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: BackFilingRequestRegistrationInput = {
  registrationId: "<id>",
  periods: [
    {
      startDate: new RFCDate("2026-10-08"),
      endDate: new RFCDate("2026-08-13"),
    },
  ],
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `registrationId`                                                                                 | *string*                                                                                         | :heavy_check_mark:                                                                               | The registration to back-file under.                                                             |
| `periods`                                                                                        | [tenanted.BackFilingRequestPeriodInput](../../models/tenanted/backfilingrequestperiodinput.md)[] | :heavy_check_mark:                                                                               | The periods to back-file, each within the eligible options.                                      |