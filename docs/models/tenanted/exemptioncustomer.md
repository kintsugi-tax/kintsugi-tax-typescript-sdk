# ExemptionCustomer

The owning customer's display fields, embedded on the `expand=customer` read.

## Example Usage

```typescript
import { ExemptionCustomer } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionCustomer = {
  customerName: "Acme Wholesale",
  companyName: "Acme Holdings LLC",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    | Example                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `customerName`                                                                                                                                 | *string*                                                                                                                                       | :heavy_minus_sign:                                                                                                                             | Display name of the customer, or null when the customer has no name or has been deleted.                                                       | Acme Wholesale                                                                                                                                 |
| `companyName`                                                                                                                                  | *string*                                                                                                                                       | :heavy_minus_sign:                                                                                                                             | Registered or legal business name of the customer, when it differs from the display name. Null when the customer has no company name recorded. | Acme Holdings LLC                                                                                                                              |