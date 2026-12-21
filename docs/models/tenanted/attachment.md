# Attachment

A document stored against a related entity.

## Example Usage

```typescript
import { Attachment } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: Attachment = {
  id: "atch_2mNpQr7Ls8f3k",
  fileName: "resale-certificate.pdf",
  contentType: "application/pdf",
  size: 20481,
  relatedEntityRef: {
    id: "exmp_2mNpQr7Ls8f3k",
    type: "EXEMPTION",
  },
  uploadedAt: new Date("2026-07-28T12:00:00Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   | Example                                                                                       |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `id`                                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | Kintsugi's unique identifier for the attachment.                                              | atch_2mNpQr7Ls8f3k                                                                            |
| `fileName`                                                                                    | *string*                                                                                      | :heavy_check_mark:                                                                            | Name the file was uploaded under.                                                             | resale-certificate.pdf                                                                        |
| `contentType`                                                                                 | *string*                                                                                      | :heavy_check_mark:                                                                            | Media type of the file.                                                                       | application/pdf                                                                               |
| `size`                                                                                        | *number*                                                                                      | :heavy_check_mark:                                                                            | Size of the file in bytes.                                                                    | 20481                                                                                         |
| `relatedEntityRef`                                                                            | [tenanted.RelatedEntityRef](../../models/tenanted/relatedentityref.md)                        | :heavy_check_mark:                                                                            | The entity an attachment is held against (an exemption, registration, filing…).               |                                                                                               |
| `uploadedAt`                                                                                  | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | When the attachment was uploaded, as an RFC-3339 UTC timestamp.                               | 2026-07-28T12:00:00Z                                                                          |