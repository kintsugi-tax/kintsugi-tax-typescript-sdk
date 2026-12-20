# BackFilingRequestRegistrationOption

## Example Usage

```typescript
import { BackFilingRequestRegistrationOption } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: BackFilingRequestRegistrationOption = {
  registrationId: "<id>",
  stateCode: "<value>",
  remittanceTag: "<value>",
  periods: [],
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `registrationId`                                                           | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `stateCode`                                                                | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `remittanceTag`                                                            | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `periods`                                                                  | [v1.BackFilingRequestPeriod](../../models/v1/backfilingrequestperiod.md)[] | :heavy_check_mark:                                                         | N/A                                                                        |