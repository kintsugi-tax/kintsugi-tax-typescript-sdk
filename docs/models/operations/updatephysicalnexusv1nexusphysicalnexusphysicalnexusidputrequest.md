# UpdatePhysicalNexusV1NexusPhysicalNexusPhysicalNexusIdPutRequest

## Example Usage

```typescript
import { UpdatePhysicalNexusV1NexusPhysicalNexusPhysicalNexusIdPutRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: UpdatePhysicalNexusV1NexusPhysicalNexusPhysicalNexusIdPutRequest = {
  physicalNexusId: "<id>",
  xOrganizationId: "org_12345",
  physicalNexusUpdate: {
    startDate: new RFCDate("2024-10-03"),
    physicalNexusCategory: "EMPLOYEES_AGENTS_CONTRACTORS",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `physicalNexusId`                                                                      | *string*                                                                               | :heavy_check_mark:                                                                     | The unique identifier of the physical<br/>                                nexus to update. |                                                                                        |
| `xOrganizationId`                                                                      | *string*                                                                               | :heavy_check_mark:                                                                     | The unique identifier for the organization making the request                          | org_12345                                                                              |
| `physicalNexusUpdate`                                                                  | [v1.PhysicalNexusUpdate](../../models/v1/physicalnexusupdate.md)                       | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |