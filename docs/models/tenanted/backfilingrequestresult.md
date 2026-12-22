# BackFilingRequestResult

The filings created by a back-filing request (unapproved BACK_FILING rows).

## Example Usage

```typescript
import { BackFilingRequestResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: BackFilingRequestResult = {
  created: [
    {
      id: "<id>",
      organizationId: "<id>",
      publicFilingStatusEnum: "UNFILED",
      publicExecutedBy: "PARTNER",
      filingCategory: "REGULAR",
      publicTaxTypeEnum: "LEASE_TAX",
      countryCode: "US",
      startDate: new RFCDate("2026-11-25"),
      endDate: new RFCDate("2026-02-13"),
      isPrepayment: true,
      isFinal: true,
      transactionCount: 139394,
      approvedAt: new Date("2026-07-28T12:00:00Z"),
      createdAt: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      amount: "10.00",
      amountCalculated: "10.00",
      amountAdjusted: "10.00",
      amountDiscounts: "10.00",
      amountFees: "10.00",
      amountPenalties: "10.00",
      amountTaxCollected: "10.00",
      amountUseTax: "10.00",
      amountSales: "10.00",
      totalTaxLiability: "10.00",
      taxRemitted: "10.00",
      amountInputVatRecoverable: "10.00",
      amountInputVatTrueUp: "10.00",
      includesInputVat: true,
      excludedPurchaseTaxEstimate: "10.00",
      purchaseCount: 461829,
      amountPurchases: "10.00",
      totalTaxablePurchases: "10.00",
      amountSalesTaxLiability: "10.00",
      quarterlyPrepayBalance: {
        grossTaxLiability: "10.00",
        balanceDue: "10.00",
        prepaymentDeductions: [
          {
            label: "April prepayment",
            amount: "10.00",
            filingId: "<id>",
          },
        ],
      },
      caMayPrepayment: {
        baseTaxLiability: "10.00",
        prepaymentAmount: "10.00",
        note: "<value>",
      },
      estimatedPenaltyInterest: "10.00",
      salesBreakdown: {
        totalTaxableSales: "10.00",
        exemptSales: "10.00",
        marketplaceTransactionCount: 810242,
        creditsUtilized: "10.00",
        deferredTransactionCount: 369568,
      },
      vatRecovery: {
        inputVatRecoveryRate: "10.00",
      },
      preparedReturn: {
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
      },
    },
  ],
  totalCreated: 2,
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  | Example                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `created`                                                    | [tenanted.Filing](../../models/tenanted/filing.md)[]         | :heavy_check_mark:                                           | The BACK_FILING filings created by this request, unapproved. |                                                              |
| `totalCreated`                                               | *number*                                                     | :heavy_check_mark:                                           | How many filings were created.                               | 2                                                            |