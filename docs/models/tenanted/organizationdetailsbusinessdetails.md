# OrganizationDetailsBusinessDetails

Identity and non-address business information.

## Example Usage

```typescript
import { OrganizationDetailsBusinessDetails } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

let value: OrganizationDetailsBusinessDetails = {
  businessName: "Acme Inc",
  entityType: "LLC",
  dba: "Acme",
  incorporationState: "DE",
  incorporationCountryCode: "US",
  ein: "12-3456789",
  businessDescription: "Sells software",
  homeStateRegistration: "HS-001",
  naics: "541511",
  firstOperationsDate: new RFCDate("2020-01-15"),
  businessPhone: "+1-415-555-0100",
  businessEmail: "ops@acme.example",
  businessFiscalYearEnd: new RFCDate("2026-12-31"),
  accountingModel: "ACCRUAL",
  businessWebsites: [
    "https://acme.com",
    "https://shop.acme.com",
  ],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              | Example                                                                                  |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `businessName`                                                                           | *string*                                                                                 | :heavy_minus_sign:                                                                       | Legal business name, or null when unset.                                                 | Acme Inc                                                                                 |
| `entityType`                                                                             | [tenanted.PublicEntityTypeEnum](../../models/tenanted/publicentitytypeenum.md)           | :heavy_minus_sign:                                                                       | Legal entity type, or null when unset.                                                   | LLC                                                                                      |
| `dba`                                                                                    | *string*                                                                                 | :heavy_minus_sign:                                                                       | Doing-business-as name, or null when unset.                                              | Acme                                                                                     |
| `incorporationState`                                                                     | *string*                                                                                 | :heavy_minus_sign:                                                                       | State or province of incorporation, or null when unset.                                  | DE                                                                                       |
| `incorporationCountryCode`                                                               | *string*                                                                                 | :heavy_minus_sign:                                                                       | ISO 3166-1 alpha-2 country code, such as `US`, `CA` or `GB`. `null` when unset.          | US                                                                                       |
| `ein`                                                                                    | *string*                                                                                 | :heavy_minus_sign:                                                                       | Employer identification number, or null when unset.                                      | 12-3456789                                                                               |
| `businessDescription`                                                                    | *string*                                                                                 | :heavy_minus_sign:                                                                       | Short description of the business, or null when unset.                                   | Sells software                                                                           |
| `homeStateRegistration`                                                                  | *string*                                                                                 | :heavy_minus_sign:                                                                       | Home-state registration identifier, or null when unset.                                  | HS-001                                                                                   |
| `naics`                                                                                  | *string*                                                                                 | :heavy_minus_sign:                                                                       | NAICS industry code, or null when unset.                                                 | 541511                                                                                   |
| `firstOperationsDate`                                                                    | [RFCDate](../../types/rfcdate.md)                                                        | :heavy_minus_sign:                                                                       | Date of legal incorporation (YYYY-MM-DD), or null when unset.                            | 2020-01-15                                                                               |
| `businessPhone`                                                                          | *string*                                                                                 | :heavy_minus_sign:                                                                       | Primary business phone, or null when unset.                                              | +1-415-555-0100                                                                          |
| `businessEmail`                                                                          | *string*                                                                                 | :heavy_minus_sign:                                                                       | Primary business email, or null when unset.                                              | ops@acme.example                                                                         |
| `businessFiscalYearEnd`                                                                  | [RFCDate](../../types/rfcdate.md)                                                        | :heavy_minus_sign:                                                                       | Fiscal year end date (YYYY-MM-DD), or null when unset.                                   | 2026-12-31                                                                               |
| `accountingModel`                                                                        | [tenanted.PublicAccountingModelEnum](../../models/tenanted/publicaccountingmodelenum.md) | :heavy_minus_sign:                                                                       | Accounting basis, or null when unset.                                                    | ACCRUAL                                                                                  |
| `businessWebsites`                                                                       | *string*[]                                                                               | :heavy_check_mark:                                                                       | Company or storefront website URLs, normalized. An empty list when none were saved.      | [<br/>"https://acme.com",<br/>"https://shop.acme.com"<br/>]                              |