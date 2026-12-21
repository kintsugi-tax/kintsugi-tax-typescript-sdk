# ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest

## Example Usage

```typescript
import { ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest = {
  status: "REGISTERED,PROCESSING",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   | Example                                                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `status`                                                                      | *string*                                                                      | :heavy_minus_sign:                                                            | Comma-separated lifecycle statuses; keeps jurisdictions matching any of them. | REGISTERED,PROCESSING                                                         |
| `apiVersion`                                                                  | [RFCDate](../../types/rfcdate.md)                                             | :heavy_minus_sign:                                                            | N/A                                                                           |                                                                               |
| `organizationId`                                                              | *string*                                                                      | :heavy_minus_sign:                                                            | Narrow the request to one organization (Organization-Id selector).            | orgn_12345                                                                    |
| `connectionId`                                                                | *string*                                                                      | :heavy_minus_sign:                                                            | Narrow the request to a connection's organization.                            | conn_12345                                                                    |
| `entityId`                                                                    | *string*                                                                      | :heavy_minus_sign:                                                            | Narrow the request to a platform entity's organization.                       | realm_12345                                                                   |
| `entitySource`                                                                | *string*                                                                      | :heavy_minus_sign:                                                            | Optional source to disambiguate an Entity-Id.                                 | QUICKBOOKS                                                                    |