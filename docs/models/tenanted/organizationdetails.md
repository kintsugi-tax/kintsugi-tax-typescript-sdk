# OrganizationDetails

Directory-level detail for an organization, returned only when requested.

Entity type, masked EIN, industry, primary contact, registered-state count, and the
date it joined the portfolio. Included on a list row or the get-by-id response only
when the request passes `expand=details`.

## Example Usage

```typescript
import { OrganizationDetails } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OrganizationDetails = {
  entityType: "LLC",
  einMasked: "**-***6789",
  industry: "454110",
  primaryContactName: "<value>",
  primaryContactEmail: "<value>",
  registeredStates: 330907,
  clientSince: new Date("2026-07-28T12:00:00Z"),
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            | Example                                                                                                |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `entityType`                                                                                           | [tenanted.PublicEntityTypeEnum](../../models/tenanted/publicentitytypeenum.md)                         | :heavy_check_mark:                                                                                     | Legal entity type, or null if not captured.                                                            | LLC                                                                                                    |
| `einMasked`                                                                                            | *string*                                                                                               | :heavy_check_mark:                                                                                     | Employer Identification Number with all but the last four digits masked, or null if no EIN is on file. | **-***6789                                                                                             |
| `industry`                                                                                             | *string*                                                                                               | :heavy_check_mark:                                                                                     | NAICS industry code, or null if not captured.                                                          | 454110                                                                                                 |
| `primaryContactName`                                                                                   | *string*                                                                                               | :heavy_check_mark:                                                                                     | Business contact name. Empty string if unset.                                                          |                                                                                                        |
| `primaryContactEmail`                                                                                  | *string*                                                                                               | :heavy_check_mark:                                                                                     | Business contact email. Empty string if unset.                                                         |                                                                                                        |
| `registeredStates`                                                                                     | *number*                                                                                               | :heavy_check_mark:                                                                                     | Number of states the organization has registrations in.                                                |                                                                                                        |
| `clientSince`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)          | :heavy_check_mark:                                                                                     | When the organization joined the portfolio, or null if it is not linked to a portfolio.                | 2026-07-28T12:00:00Z                                                                                   |