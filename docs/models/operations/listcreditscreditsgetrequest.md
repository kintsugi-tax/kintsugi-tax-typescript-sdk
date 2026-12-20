# ListCreditsCreditsGetRequest

## Example Usage

```typescript
import { ListCreditsCreditsGetRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: ListCreditsCreditsGetRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `registrationId`                                                                             | *string*                                                                                     | :heavy_minus_sign:                                                                           | Return only credits held against this registration.                                          |                                                                                              |
| `limit`                                                                                      | *number*                                                                                     | :heavy_minus_sign:                                                                           | Maximum number of items to return.                                                           |                                                                                              |
| `cursor`                                                                                     | *string*                                                                                     | :heavy_minus_sign:                                                                           | Opaque cursor from a prior response's nextCursor or previousCursor. Omit for the first page. |                                                                                              |
| `apiVersion`                                                                                 | [RFCDate](../../types/rfcdate.md)                                                            | :heavy_minus_sign:                                                                           | N/A                                                                                          |                                                                                              |
| `organizationId`                                                                             | *string*                                                                                     | :heavy_minus_sign:                                                                           | Narrow the request to one organization (Organization-Id selector).                           | orgn_12345                                                                                   |
| `connectionId`                                                                               | *string*                                                                                     | :heavy_minus_sign:                                                                           | Narrow the request to a connection's organization.                                           | conn_12345                                                                                   |
| `entityId`                                                                                   | *string*                                                                                     | :heavy_minus_sign:                                                                           | Narrow the request to a platform entity's organization.                                      | realm_12345                                                                                  |
| `entitySource`                                                                               | *string*                                                                                     | :heavy_minus_sign:                                                                           | Optional source to disambiguate an Entity-Id.                                                | QUICKBOOKS                                                                                   |