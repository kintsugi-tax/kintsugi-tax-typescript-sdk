# ListAttachmentsAttachmentsGetRequest

## Example Usage

```typescript
import { ListAttachmentsAttachmentsGetRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: ListAttachmentsAttachmentsGetRequest = {
  relatedEntityId: "exmp_2mNpQr7Ls8f3k",
  relatedEntityType: "EXEMPTION",
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        | Example                                                            |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `relatedEntityId`                                                  | *string*                                                           | :heavy_check_mark:                                                 | The related entity whose attachments to list.                      | exmp_2mNpQr7Ls8f3k                                                 |
| `relatedEntityType`                                                | *string*                                                           | :heavy_check_mark:                                                 | Kind of related entity.                                            | EXEMPTION                                                          |
| `apiVersion`                                                       | [RFCDate](../../types/rfcdate.md)                                  | :heavy_minus_sign:                                                 | N/A                                                                |                                                                    |
| `organizationId`                                                   | *string*                                                           | :heavy_minus_sign:                                                 | Narrow the request to one organization (Organization-Id selector). | orgn_12345                                                         |
| `connectionId`                                                     | *string*                                                           | :heavy_minus_sign:                                                 | Narrow the request to a connection's organization.                 | conn_12345                                                         |
| `entityId`                                                         | *string*                                                           | :heavy_minus_sign:                                                 | Narrow the request to a platform entity's organization.            | realm_12345                                                        |
| `entitySource`                                                     | *string*                                                           | :heavy_minus_sign:                                                 | Optional source to disambiguate an Entity-Id.                      | QUICKBOOKS                                                         |