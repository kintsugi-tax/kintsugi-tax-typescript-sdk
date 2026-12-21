# ProductCategoryRead

## Example Usage

```typescript
import { ProductCategoryRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: ProductCategoryRead = {
  name: "Digital",
  subcategories: [],
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  | Example                                                                      |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `name`                                                                       | *string*                                                                     | :heavy_check_mark:                                                           | Tax category display label (e.g. 'Physical', 'Services', 'Digital', 'Misc'). | Digital                                                                      |
| `subcategories`                                                              | [v1.ProductSubCategory](../../models/v1/productsubcategory.md)[]             | :heavy_check_mark:                                                           | List of subcategories associated with the product category                   |                                                                              |