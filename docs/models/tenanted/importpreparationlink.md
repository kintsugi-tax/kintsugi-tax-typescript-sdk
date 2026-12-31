# ImportPreparationLink

A link to open before importing a registration.

## Example Usage

```typescript
import { ImportPreparationLink } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ImportPreparationLink = {
  label: "<value>",
  url: "https://milky-guide.com/",
};
```

## Fields

| Field                | Type                 | Required             | Description          |
| -------------------- | -------------------- | -------------------- | -------------------- |
| `label`              | *string*             | :heavy_check_mark:   | Text of the link.    |
| `url`                | *string*             | :heavy_check_mark:   | Page the link opens. |