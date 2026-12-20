# BackFilingRequestPeriodInput

One period a customer is requesting a back-filing for.

## Example Usage

```typescript
import { BackFilingRequestPeriodInput } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: BackFilingRequestPeriodInput = {
  startDate: new RFCDate("2025-07-16"),
  endDate: new RFCDate("2024-12-18"),
};
```

## Fields

| Field                                   | Type                                    | Required                                | Description                             |
| --------------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- |
| `startDate`                             | [RFCDate](../../types/rfcdate.md)       | :heavy_check_mark:                      | First day of the period, as YYYY-MM-DD. |
| `endDate`                               | [RFCDate](../../types/rfcdate.md)       | :heavy_check_mark:                      | Last day of the period, as YYYY-MM-DD.  |