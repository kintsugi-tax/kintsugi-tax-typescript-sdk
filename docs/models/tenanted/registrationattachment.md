# RegistrationAttachment

Metadata for a file stored against a registration.

## Example Usage

```typescript
import { RegistrationAttachment } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: RegistrationAttachment = {
  id: "<id>",
  fileName: "state-portal-confirmation.pdf",
  mimeType: "application/pdf",
  fileSizeBytes: 20480,
  createdAt: new Date("2026-07-28T12:00:00Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   | Example                                                                                       |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `id`                                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | Kintsugi's unique identifier for the stored attachment.                                       |                                                                                               |
| `fileName`                                                                                    | *string*                                                                                      | :heavy_check_mark:                                                                            | The uploaded file's name.                                                                     | state-portal-confirmation.pdf                                                                 |
| `mimeType`                                                                                    | *string*                                                                                      | :heavy_check_mark:                                                                            | The uploaded file's MIME type, as sent by the client.                                         | application/pdf                                                                               |
| `fileSizeBytes`                                                                               | *number*                                                                                      | :heavy_check_mark:                                                                            | The uploaded file's size in bytes.                                                            | 20480                                                                                         |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | When the attachment was stored, as an RFC-3339 UTC timestamp.                                 | 2026-07-28T12:00:00Z                                                                          |