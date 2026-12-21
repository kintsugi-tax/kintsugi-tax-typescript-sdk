# CreateTaxEstimateTaxEstimationsPostRequest

## Example Usage

```typescript
import { CreateTaxEstimateTaxEstimationsPostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: CreateTaxEstimateTaxEstimationsPostRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  taxEstimateCreate: {
    externalId: "txn-1001",
    date: new Date("2026-07-28T12:00:00Z"),
    currency: "USD",
    customer: {
      externalId: "cust-1001",
      countryCode: "US",
    },
    addresses: [],
    transactionItems: [
      {
        externalId: "item-1",
        productCategory: "Physical",
        productSubcategory: "General Clothing",
        quantity: "2",
        amount: "100.00",
      },
    ],
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              | Example                                                                  |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `apiVersion`                                                             | [RFCDate](../../types/rfcdate.md)                                        | :heavy_minus_sign:                                                       | N/A                                                                      |                                                                          |
| `organizationId`                                                         | *string*                                                                 | :heavy_minus_sign:                                                       | Target organization id (Organization-Id selector).                       | orgn_12345                                                               |
| `connectionId`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Target connection id; resolves to its organization.                      | conn_12345                                                               |
| `entityId`                                                               | *string*                                                                 | :heavy_minus_sign:                                                       | Platform entity id; resolves to a connection's organization.             | realm_12345                                                              |
| `entitySource`                                                           | *string*                                                                 | :heavy_minus_sign:                                                       | Optional source to disambiguate an Entity-Id.                            | QUICKBOOKS                                                               |
| `taxEstimateCreate`                                                      | [tenanted.TaxEstimateCreate](../../models/tenanted/taxestimatecreate.md) | :heavy_check_mark:                                                       | N/A                                                                      |                                                                          |