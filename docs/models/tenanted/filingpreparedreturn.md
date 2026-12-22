# FilingPreparedReturn

The `expand=preparedReturn` bucket: the filing's return laid out by form line.

## Example Usage

```typescript
import { FilingPreparedReturn } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: FilingPreparedReturn = {
  vatReport: {
    filingId: "<id>",
    organizationId: "<id>",
    countryCode: "US",
    returnForm: "<value>",
    returnFormLabel: "<value>",
    filingEntityRegistrationNumber: "<value>",
    periodStart: new RFCDate("2025-03-21"),
    periodEnd: new RFCDate("2024-12-02"),
    currency: "Naira",
    sections: [
      {
        sectionLabel: "<value>",
        boxes: [],
      },
    ],
    vatReturnSummary: {
      totalOutputVat: "10.00",
      totalInputVat: "10.00",
      netVatPayable: "10.00",
      totalSalesExVat: "10.00",
      totalPurchasesExVat: "10.00",
    },
    ossDestinations: [
      {
        countryCode: "DE",
        countryName: "<value>",
        taxableAmount: "10.00",
        vatRate: "0.082500000",
        vatAmount: "10.00",
      },
    ],
    limitations: [],
  },
  vatReport1: {
    filingId: "<id>",
    organizationId: "<id>",
    countryCode: "US",
    returnForm: "<value>",
    returnFormLabel: "<value>",
    filingEntityRegistrationNumber: "<value>",
    periodStart: new RFCDate("2025-03-06"),
    periodEnd: new RFCDate("2026-10-04"),
    currency: "Metical",
    sections: [],
    vatReturnSummary: {
      totalOutputVat: "10.00",
      totalInputVat: "10.00",
      netVatPayable: "10.00",
      totalSalesExVat: "10.00",
      totalPurchasesExVat: "10.00",
    },
    ossDestinations: [
      {
        countryCode: "DE",
        countryName: "<value>",
        taxableAmount: "10.00",
        vatRate: "0.082500000",
        vatAmount: "10.00",
      },
    ],
    limitations: [],
  },
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `vatReport`                                                      | [tenanted.VatReport](../../models/tenanted/vatreport.md)         | :heavy_check_mark:                                               | A VAT return report for one filing, laid out by return-form box. |
| `vatReport1`                                                     | [tenanted.VatReport](../../models/tenanted/vatreport.md)         | :heavy_check_mark:                                               | A VAT return report for one filing, laid out by return-form box. |