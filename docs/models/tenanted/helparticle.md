# HelpArticle

A help-center link shown alongside a jurisdiction's registration form.

## Example Usage

```typescript
import { HelpArticle } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: HelpArticle = {
  label: "<value>",
  url: "https://neglected-farmer.name",
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `label`                                   | *string*                                  | :heavy_check_mark:                        | Human-readable title of the help article. |
| `url`                                     | *string*                                  | :heavy_check_mark:                        | Link to the help article.                 |