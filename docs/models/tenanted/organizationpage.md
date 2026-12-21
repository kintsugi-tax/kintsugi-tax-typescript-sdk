# OrganizationPage

A keyset (cursor) page of organizations for ``GET /organizations``.

## Example Usage

```typescript
import { OrganizationPage } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: OrganizationPage = {
  items: [
    {
      id: "<id>",
      organizationId: "<id>",
      name: "<value>",
      publicOrganizationStatusEnum: "ACTIVE",
      externalId: "<id>",
      isTest: true,
      city: "Lake Rory",
      details: {
        entityType: "LLC",
        einMasked: "**-***6789",
        industry: "454110",
        primaryContactName: "<value>",
        primaryContactEmail: "<value>",
        registeredStates: 764177,
        clientSince: new Date("2026-07-28T12:00:00Z"),
      },
      filingMetrics: {
        totalFilings: 12,
        filed: 8,
        pendingApproval: 3,
        overdue: 1,
        liabilityByCurrency: [],
      },
    },
  ],
};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                     | [tenanted.OrganizationListItem](../../models/tenanted/organizationlistitem.md)[]                            | :heavy_check_mark:                                                                                          | Organizations on this page, in the page's sort order (name).                                                |
| `nextCursor`                                                                                                | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Opaque cursor for the next page, or null on the last page. Echo it as the request `cursor` to page forward. |
| `previousCursor`                                                                                            | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Opaque cursor for the previous page, or null on the first page.                                             |
| `hasMore`                                                                                                   | *boolean*                                                                                                   | :heavy_minus_sign:                                                                                          | Whether a next page exists.                                                                                 |
| `hasPrevious`                                                                                               | *boolean*                                                                                                   | :heavy_minus_sign:                                                                                          | Whether a previous page exists.                                                                             |