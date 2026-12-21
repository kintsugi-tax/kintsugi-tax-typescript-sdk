# FilingArtifactRef

One filing artifact: the attachment holding a filed return or payment document.

## Example Usage

```typescript
import { FilingArtifactRef } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FilingArtifactRef = {
  id: "<id>",
  fileName: "example.file",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | Attachment id of the artifact. Download it through the attachments API (`GET /attachments/{id}/download`). |
| `fileName`                                                                                                 | *string*                                                                                                   | :heavy_check_mark:                                                                                         | Original file name of the artifact.                                                                        |