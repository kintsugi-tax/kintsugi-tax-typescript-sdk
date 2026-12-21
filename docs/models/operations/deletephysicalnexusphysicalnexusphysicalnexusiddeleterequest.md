# DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest

## Example Usage

```typescript
import { DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest = {
  physicalNexusId: "<id>",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  | Example                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `physicalNexusId`                                            | *string*                                                     | :heavy_check_mark:                                           | The unique identifier of the physical nexus.                 |                                                              |
| `apiVersion`                                                 | [RFCDate](../../types/rfcdate.md)                            | :heavy_minus_sign:                                           | N/A                                                          |                                                              |
| `organizationId`                                             | *string*                                                     | :heavy_minus_sign:                                           | Target organization id (Organization-Id selector).           | orgn_12345                                                   |
| `connectionId`                                               | *string*                                                     | :heavy_minus_sign:                                           | Target connection id; resolves to its organization.          | conn_12345                                                   |
| `entityId`                                                   | *string*                                                     | :heavy_minus_sign:                                           | Platform entity id; resolves to a connection's organization. | realm_12345                                                  |
| `entitySource`                                               | *string*                                                     | :heavy_minus_sign:                                           | Optional source to disambiguate an Entity-Id.                | QUICKBOOKS                                                   |