# CreateExemptionExemptionsPostRequest

## Example Usage

```typescript
import { CreateExemptionExemptionsPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreateExemptionExemptionsPostRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  exemptionCreate: {
    publicExemptionTypeEnum: "partial",
    jurisdictionUsePercent: "25.00",
    startDate: new RFCDate("2026-01-01"),
    endDate: new RFCDate("2026-12-31"),
    countryCode: "US",
    jurisdiction: "CA",
    fein: "12-3456789",
    salesTaxId: "ST-98765",
    customerId: "cust_2mNpQr7Ls8f3k",
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          | Example                                                              |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `apiVersion`                                                         | [RFCDate](../../types/rfcdate.md)                                    | :heavy_minus_sign:                                                   | N/A                                                                  |                                                                      |
| `organizationId`                                                     | *string*                                                             | :heavy_minus_sign:                                                   | Target organization id (Organization-Id selector).                   | orgn_12345                                                           |
| `connectionId`                                                       | *string*                                                             | :heavy_minus_sign:                                                   | Target connection id; resolves to its organization.                  | conn_12345                                                           |
| `entityId`                                                           | *string*                                                             | :heavy_minus_sign:                                                   | Platform entity id; resolves to a connection's organization.         | realm_12345                                                          |
| `entitySource`                                                       | *string*                                                             | :heavy_minus_sign:                                                   | Optional source to disambiguate an Entity-Id.                        | QUICKBOOKS                                                           |
| `exemptionCreate`                                                    | [tenanted.ExemptionCreate](../../models/tenanted/exemptioncreate.md) | :heavy_check_mark:                                                   | N/A                                                                  |                                                                      |