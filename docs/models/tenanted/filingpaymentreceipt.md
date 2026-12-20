# FilingPaymentReceipt

A payment receipt uploaded for a filing.

## Example Usage

```typescript
import { FilingPaymentReceipt } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FilingPaymentReceipt = {
  id: "atch_2mNpQr7Ls8f3k",
  fileName: "receipt.pdf",
  uploadedAt: new Date("2026-10-09T12:00:00Z"),
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               | Example                                                                                                   |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                      | *string*                                                                                                  | :heavy_check_mark:                                                                                        | Attachment id of the receipt. Download it through the attachments API (`GET /attachments/{id}/download`). | atch_2mNpQr7Ls8f3k                                                                                        |
| `fileName`                                                                                                | *string*                                                                                                  | :heavy_check_mark:                                                                                        | Name the file was uploaded under.                                                                         | receipt.pdf                                                                                               |
| `uploadedAt`                                                                                              | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)             | :heavy_check_mark:                                                                                        | When the receipt was uploaded, as an RFC-3339 UTC timestamp.                                              | 2026-10-09T12:00:00Z                                                                                      |