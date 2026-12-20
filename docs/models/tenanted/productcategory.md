# ProductCategory

A top-level tax category and the subcategories valid under it.

## Example Usage

```typescript
import { ProductCategory } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ProductCategory = {
  publicProductCategoryEnum: "Misc",
  subcategories: [],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `publicProductCategoryEnum`                                                              | [tenanted.PublicProductCategoryEnum](../../models/tenanted/publicproductcategoryenum.md) | :heavy_check_mark:                                                                       | Top-level tax category for a product.                                                    |
| `subcategories`                                                                          | [tenanted.ProductSubcategory](../../models/tenanted/productsubcategory.md)[]             | :heavy_check_mark:                                                                       | Subcategories valid under this category. Never empty.                                    |