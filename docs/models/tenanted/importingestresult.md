# ImportIngestResult

Result of requesting the validated rows be imported, including a no-op retry.

## Example Usage

```typescript
import { ImportIngestResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportIngestResult = {
  importId: "<id>",
  publicImportStatusEnum: "SUCCESS",
};
```

## Fields

| Field                                                                                                                                                                                                                            | Type                                                                                                                                                                                                                             | Required                                                                                                                                                                                                                         | Description                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `importId`                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                                               | Id of the import.                                                                                                                                                                                                                |
| `publicImportStatusEnum`                                                                                                                                                                                                         | [tenanted.PublicImportStatusEnum](../../models/tenanted/publicimportstatusenum.md)                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                               | Frozen projection of the import lifecycle status.<br/><br/>Mirrors ``ImportStatusEnum`` except ``ARCHIVED``: an archived import is hidden<br/>from every read on this surface (byte-identical 404), so the value can never<br/>reach a response. |