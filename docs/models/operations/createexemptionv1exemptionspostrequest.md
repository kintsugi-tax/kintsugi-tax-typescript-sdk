# CreateExemptionV1ExemptionsPostRequest

## Example Usage

```typescript
import { CreateExemptionV1ExemptionsPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreateExemptionV1ExemptionsPostRequest = {
  xOrganizationId: "org_12345",
  v1ExemptionCreate: {
    exemptionType: "mpu_regular_long_term_purchase",
    startDate: new RFCDate("2025-08-31"),
    customerId: "<id>",
    fein: "<value>",
    salesTaxId: "<id>",
    exemptionStatus: "EXPIRED",
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |
| `v1ExemptionCreate`                                           | [v1.V1ExemptionCreate](../../models/v1/v1exemptioncreate.md)  | :heavy_check_mark:                                            | N/A                                                           |                                                               |