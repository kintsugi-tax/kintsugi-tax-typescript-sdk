# ProductSubcategory

A subcategory within a category, for the category picker.

## Example Usage

```typescript
import { ProductSubcategory } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ProductSubcategory = {
  label: "General Clothing",
  description: "what zowie manipulate truly healthily courageous",
  example: "<value>",
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `label`                                                                                                                              | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Subcategory display label. Send it as `productSubcategory`, paired with the category, on create/patch to resolve a product tax code. | General Clothing                                                                                                                     |
| `description`                                                                                                                        | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | What this subcategory covers for sales-tax purposes.                                                                                 |                                                                                                                                      |
| `example`                                                                                                                            | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Example products or services in this subcategory.                                                                                    |                                                                                                                                      |