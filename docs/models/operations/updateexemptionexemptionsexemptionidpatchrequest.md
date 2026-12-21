# UpdateExemptionExemptionsExemptionIdPatchRequest

## Example Usage

```typescript
import { UpdateExemptionExemptionsExemptionIdPatchRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: UpdateExemptionExemptionsExemptionIdPatchRequest = {
  exemptionId: "<id>",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  exemptionUpdate: {
    startDate: new RFCDate("2026-01-01"),
    endDate: new RFCDate("2026-12-31"),
    fein: "12-3456789",
    salesTaxId: "ST-98765",
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          | Example                                                              |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `exemptionId`                                                        | *string*                                                             | :heavy_check_mark:                                                   | The unique identifier of the exemption.                              |                                                                      |
| `apiVersion`                                                         | [RFCDate](../../types/rfcdate.md)                                    | :heavy_minus_sign:                                                   | N/A                                                                  |                                                                      |
| `organizationId`                                                     | *string*                                                             | :heavy_minus_sign:                                                   | Target organization id (Organization-Id selector).                   | orgn_12345                                                           |
| `connectionId`                                                       | *string*                                                             | :heavy_minus_sign:                                                   | Target connection id; resolves to its organization.                  | conn_12345                                                           |
| `entityId`                                                           | *string*                                                             | :heavy_minus_sign:                                                   | Platform entity id; resolves to a connection's organization.         | realm_12345                                                          |
| `entitySource`                                                       | *string*                                                             | :heavy_minus_sign:                                                   | Optional source to disambiguate an Entity-Id.                        | QUICKBOOKS                                                           |
| `exemptionUpdate`                                                    | [tenanted.ExemptionUpdate](../../models/tenanted/exemptionupdate.md) | :heavy_check_mark:                                                   | N/A                                                                  |                                                                      |