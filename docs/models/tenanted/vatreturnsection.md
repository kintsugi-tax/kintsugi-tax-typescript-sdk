# VatReturnSection

A group of boxes on the VAT return form.

## Example Usage

```typescript
import { VatReturnSection } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: VatReturnSection = {
  sectionLabel: "<value>",
  boxes: [],
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `sectionLabel`                                                                                  | *string*                                                                                        | :heavy_check_mark:                                                                              | Label of the section.                                                                           |
| `boxes`                                                                                         | [tenanted.VatReturnBox](../../models/tenanted/vatreturnbox.md)[]                                | :heavy_check_mark:                                                                              | Boxes in this section.                                                                          |
| `note`                                                                                          | *string*                                                                                        | :heavy_minus_sign:                                                                              | Instruction for filing this section in the government portal. Null when the section needs none. |