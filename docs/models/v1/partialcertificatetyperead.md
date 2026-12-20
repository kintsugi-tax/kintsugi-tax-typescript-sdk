# PartialCertificateTypeRead

One certificate form the Add Exemption dropdown can offer for a partial exemption.

## Example Usage

```typescript
import { PartialCertificateTypeRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: PartialCertificateTypeRead = {
  code: "<value>",
  name: "<value>",
  jurisdiction: "<value>",
  countryCodeEnum: "LU",
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `code`                                                   | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `name`                                                   | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `jurisdiction`                                           | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `countryCodeEnum`                                        | [v1.CountryCodeEnum](../../models/v1/countrycodeenum.md) | :heavy_check_mark:                                       | N/A                                                      |