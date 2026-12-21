# ValidateImportImportsValidatePostRequest

## Example Usage

```typescript
import { ValidateImportImportsValidatePostRequest } from "@kintsugi-tax/tax-platform-sdk/models/operations";

let value: ValidateImportImportsValidatePostRequest = {
  organizationId: "orgn_12345",
  connectionId: "conn_12345",
  entityId: "realm_12345",
  entitySource: "QUICKBOOKS",
  importValidateRequest: {
    fileName: "example.file",
    data: "<value>",
    source: "<value>",
  },
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      | Example                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `apiVersion`                                                                     | [RFCDate](../../types/rfcdate.md)                                                | :heavy_minus_sign:                                                               | N/A                                                                              |                                                                                  |
| `organizationId`                                                                 | *string*                                                                         | :heavy_minus_sign:                                                               | Target organization id (Organization-Id selector).                               | orgn_12345                                                                       |
| `connectionId`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | Target connection id; resolves to its organization.                              | conn_12345                                                                       |
| `entityId`                                                                       | *string*                                                                         | :heavy_minus_sign:                                                               | Platform entity id; resolves to a connection's organization.                     | realm_12345                                                                      |
| `entitySource`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | Optional source to disambiguate an Entity-Id.                                    | QUICKBOOKS                                                                       |
| `importValidateRequest`                                                          | [tenanted.ImportValidateRequest](../../models/tenanted/importvalidaterequest.md) | :heavy_check_mark:                                                               | N/A                                                                              |                                                                                  |