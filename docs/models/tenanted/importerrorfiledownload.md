# ImportErrorFileDownload

Download instructions for an import's validation or row-processing error artifact.

## Example Usage

```typescript
import { ImportErrorFileDownload } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportErrorFileDownload = {
  downloadUrl: "https://blind-dwell.com",
  expiresInSeconds: 459797,
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `downloadUrl`                                                                                   | *string*                                                                                        | :heavy_check_mark:                                                                              | Presigned URL to download the error artifact. Empty when the bytes are returned inline instead. |
| `expiresInSeconds`                                                                              | *number*                                                                                        | :heavy_check_mark:                                                                              | How long downloadUrl stays valid, in seconds. 0 when downloadUrl is empty.                      |
| `inlineContentBase64`                                                                           | *string*                                                                                        | :heavy_minus_sign:                                                                              | Base64-encoded error artifact bytes, present only when downloadUrl is empty.                    |