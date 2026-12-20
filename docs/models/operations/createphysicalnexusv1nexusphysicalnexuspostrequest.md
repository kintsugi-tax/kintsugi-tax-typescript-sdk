# CreatePhysicalNexusV1NexusPhysicalNexusPostRequest

## Example Usage

```typescript
import { CreatePhysicalNexusV1NexusPhysicalNexusPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreatePhysicalNexusV1NexusPhysicalNexusPostRequest = {
  xOrganizationId: "org_12345",
  physicalNexusCreate: {
    countryCodeEnum: "BN",
    stateCode: "<value>",
    startDate: new RFCDate("2024-06-06"),
    physicalNexusCategory: "WAREHOUSE_AND_INVENTORY_PRESENCE",
  },
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      | Example                                                          |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `xOrganizationId`                                                | *string*                                                         | :heavy_check_mark:                                               | The unique identifier for the organization making the request    | org_12345                                                        |
| `physicalNexusCreate`                                            | [v1.PhysicalNexusCreate](../../models/v1/physicalnexuscreate.md) | :heavy_check_mark:                                               | N/A                                                              |                                                                  |