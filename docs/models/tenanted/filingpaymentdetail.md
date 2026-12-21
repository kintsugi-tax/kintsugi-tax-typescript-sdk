# FilingPaymentDetail

One line of the payment details, such as the bank account to pay into.

## Example Usage

```typescript
import { FilingPaymentDetail } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FilingPaymentDetail = {
  label: "IBAN",
  value: "GB36BARC20051773152391",
};
```

## Fields

| Field                         | Type                          | Required                      | Description                   | Example                       |
| ----------------------------- | ----------------------------- | ----------------------------- | ----------------------------- | ----------------------------- |
| `label`                       | *string*                      | :heavy_check_mark:            | What the value is.            | IBAN                          |
| `value`                       | *string*                      | :heavy_check_mark:            | The value to use when paying. | GB36BARC20051773152391        |