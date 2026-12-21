# ListExemptionRequestsExemptionRequestsGetRequest

## Example Usage

```typescript
import { ListExemptionRequestsExemptionRequestsGetRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: ListExemptionRequestsExemptionRequestsGetRequest = {
  status: "SENT",
  jurisdiction: "CA",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             | Example                                                                                 |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `status`                                                                                | *string*                                                                                | :heavy_minus_sign:                                                                      | Filter by lifecycle status; returns only requests in that status.                       | SENT                                                                                    |
| `jurisdiction`                                                                          | *string*                                                                                | :heavy_minus_sign:                                                                      | Two-letter US state code. Returns only requests whose jurisdictions include this state. | CA                                                                                      |
| `apiVersion`                                                                            | [RFCDate](../../types/rfcdate.md)                                                       | :heavy_minus_sign:                                                                      | N/A                                                                                     |                                                                                         |
| `organizationId`                                                                        | *string*                                                                                | :heavy_minus_sign:                                                                      | Narrow the request to one organization (Organization-Id selector).                      | orgn_12345                                                                              |
| `connectionId`                                                                          | *string*                                                                                | :heavy_minus_sign:                                                                      | Narrow the request to a connection's organization.                                      | conn_12345                                                                              |
| `entityId`                                                                              | *string*                                                                                | :heavy_minus_sign:                                                                      | Narrow the request to a platform entity's organization.                                 | realm_12345                                                                             |
| `entitySource`                                                                          | *string*                                                                                | :heavy_minus_sign:                                                                      | Optional source to disambiguate an Entity-Id.                                           | QUICKBOOKS                                                                              |