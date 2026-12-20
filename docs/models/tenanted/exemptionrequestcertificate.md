# ExemptionRequestCertificate

A certificate document uploaded against an exemption request.

## Example Usage

```typescript
import { ExemptionRequestCertificate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionRequestCertificate = {
  id: "atch_2mNpQr7Ls8f3k",
  fileName: "resale-certificate.pdf",
  mimeType: "application/pdf",
  publicCertificateReviewStatusEnum: "DUPLICATE",
  uploadedAt: new Date("2026-07-28T12:00:00Z"),
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              | Example                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                     | *string*                                                                                                 | :heavy_check_mark:                                                                                       | Kintsugi's unique identifier for the certificate document.                                               | atch_2mNpQr7Ls8f3k                                                                                       |
| `fileName`                                                                                               | *string*                                                                                                 | :heavy_check_mark:                                                                                       | Name the file was uploaded under.                                                                        | resale-certificate.pdf                                                                                   |
| `mimeType`                                                                                               | *string*                                                                                                 | :heavy_check_mark:                                                                                       | Media type of the file.                                                                                  | application/pdf                                                                                          |
| `publicCertificateReviewStatusEnum`                                                                      | [tenanted.PublicCertificateReviewStatusEnum](../../models/tenanted/publiccertificatereviewstatusenum.md) | :heavy_check_mark:                                                                                       | Review status of a certificate uploaded against an exemption request.                                    |                                                                                                          |
| `uploadedAt`                                                                                             | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)            | :heavy_check_mark:                                                                                       | When the certificate was uploaded, as an RFC-3339 UTC timestamp.                                         | 2026-07-28T12:00:00Z                                                                                     |