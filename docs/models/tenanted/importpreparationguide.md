# ImportPreparationGuide

What to do and have ready before importing a registration.

## Example Usage

```typescript
import { ImportPreparationGuide } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportPreparationGuide = {
  portalLink: {
    label: "<value>",
    url: "https://gorgeous-coast.biz",
  },
  startLink: {
    label: "<value>",
    url: "https://better-vista.biz",
  },
  whatYoullNeed: [
    "<value 1>",
    "<value 2>",
  ],
  whatYoullNeedUseTax: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `portalLink`                                                                                                     | [tenanted.ImportPreparationLink](../../models/tenanted/importpreparationlink.md)                                 | :heavy_check_mark:                                                                                               | Tax authority portal that holds the account details. `null` when none is recorded.                               |
| `startLink`                                                                                                      | [tenanted.ImportPreparationLink](../../models/tenanted/importpreparationlink.md)                                 | :heavy_check_mark:                                                                                               | Help to read first. `null` when the jurisdiction has none.                                                       |
| `whatYoullNeed`                                                                                                  | *string*[]                                                                                                       | :heavy_check_mark:                                                                                               | Details to have ready before the import.                                                                         |
| `whatYoullNeedUseTax`                                                                                            | *string*[]                                                                                                       | :heavy_check_mark:                                                                                               | Replaces `whatYoullNeed` for a standalone use tax account. Empty when `whatYoullNeed` applies to every tax type. |