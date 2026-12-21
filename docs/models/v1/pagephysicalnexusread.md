# PagePhysicalNexusRead

## Example Usage

```typescript
import { PagePhysicalNexusRead } from "@kintsugi-tax/tax-platform-sdk/models/v1";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: PagePhysicalNexusRead = {
  items: [
    {
      countryCodeEnum: "TM",
      stateCode: "<value>",
      startDate: new RFCDate("2024-07-18"),
      physicalNexusCategory: "INVENTORY",
      id: "<id>",
    },
  ],
  total: 344619,
  page: 768204,
  size: 734231,
  pages: 587644,
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `items`                                                        | [v1.PhysicalNexusRead](../../models/v1/physicalnexusread.md)[] | :heavy_check_mark:                                             | N/A                                                            |
| `total`                                                        | *number*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `page`                                                         | *number*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `size`                                                         | *number*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `pages`                                                        | *number*                                                       | :heavy_check_mark:                                             | N/A                                                            |