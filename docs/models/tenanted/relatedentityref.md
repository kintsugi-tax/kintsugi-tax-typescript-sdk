# RelatedEntityRef

The entity an attachment is held against (an exemption, registration, filing…).

## Example Usage

```typescript
import { RelatedEntityRef } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: RelatedEntityRef = {
  id: "exmp_2mNpQr7Ls8f3k",
  type: "EXEMPTION",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          | Example                                              |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `id`                                                 | *string*                                             | :heavy_check_mark:                                   | Kintsugi's unique identifier for the related entity. | exmp_2mNpQr7Ls8f3k                                   |
| `type`                                               | *string*                                             | :heavy_check_mark:                                   | Kind of entity the attachment is held against.       | EXEMPTION                                            |