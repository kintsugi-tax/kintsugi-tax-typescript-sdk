# CreateCreditCreditsPostRequest

## Example Usage

```typescript
import { CreateCreditCreditsPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: CreateCreditCreditsPostRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  creditCreate: {
    registrationId: "<id>",
    amount: "100.00",
    endDate: new RFCDate("2026-12-31"),
  },
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    | Example                                                        |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `apiVersion`                                                   | [RFCDate](../../types/rfcdate.md)                              | :heavy_minus_sign:                                             | N/A                                                            |                                                                |
| `organizationId`                                               | *string*                                                       | :heavy_minus_sign:                                             | Target organization id (Organization-Id selector).             | orgn_12345                                                     |
| `connectionId`                                                 | *string*                                                       | :heavy_minus_sign:                                             | Target connection id; resolves to its organization.            | conn_12345                                                     |
| `entityId`                                                     | *string*                                                       | :heavy_minus_sign:                                             | Platform entity id; resolves to a connection's organization.   | realm_12345                                                    |
| `entitySource`                                                 | *string*                                                       | :heavy_minus_sign:                                             | Optional source to disambiguate an Entity-Id.                  | QUICKBOOKS                                                     |
| `creditCreate`                                                 | [tenanted.CreditCreate](../../models/tenanted/creditcreate.md) | :heavy_check_mark:                                             | N/A                                                            |                                                                |