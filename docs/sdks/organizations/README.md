# Tenanted.Organizations

## Overview

### Available Operations

* [getOrganizationDetails](#getorganizationdetails) - Get organization details
* [patchOrganizationDetails](#patchorganizationdetails) - Update organization details
* [listOrganizations](#listorganizations) - List organizations

## getOrganizationDetails

Returns the organization details for the org selected by Organization-Id, Connection-Id, or Entity-Id. Owners and contact SSN/DL are not included.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_organization_details" method="get" path="/organization-details" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.organizations.getOrganizationDetails({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { SDKCore } from "@kintsugi-tax/tax-platform-sdk/core.js";
import { tenantedOrganizationsGetOrganizationDetails } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedOrganizationsGetOrganizationDetails.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedOrganizationsGetOrganizationDetails(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedOrganizationsGetOrganizationDetails failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetOrganizationDetailsRequest](../../models/operations/getorganizationdetailsrequest.md)                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.OrganizationProfile](../../models/tenanted/organizationprofile.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 404                | application/json             |
| tenanted.HTTPValidationError | 422                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## patchOrganizationDetails

Partial update of business details, addresses, and contact. Send only the fields you want to change: an omitted section or field is left unchanged, and a sent field is written exactly as sent. Send null to clear a field whose description says it accepts null; null on any other field returns 422. Send null for `taxId` to remove the tax id. `taxId` needs an incorporation country, sent or stored, or the request returns 400. A US `ein` that fails the format or all-zero check returns 400. Creates the details row on the first write. Contact SSN/DL and auto-file flags are not accepted.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="patch_organization_details" method="patch" path="/organization-details" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.organizations.patchOrganizationDetails({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    organizationDetailsPatch: {
      businessDetails: {
        businessName: "Acme Inc",
        publicEntityTypeEnum: "LLC",
        dba: "Acme",
        incorporationState: "DE",
        incorporationCountryCode: "US",
        ein: "12-3456789",
        businessDescription: "Sells software",
        firstOperationsDate: new RFCDate("2020-01-15"),
        taxId: "12-3456789",
        homeStateRegistration: "HS-001",
        naics: "541511",
        businessPhone: "+1-415-555-0100",
        businessEmail: "ops@acme.example",
        businessFiscalYearEnd: new RFCDate("2026-12-31"),
        publicAccountingModelEnum: "ACCRUAL",
        businessWebsites: [
          "acme.com",
          "https://shop.acme.com",
        ],
      },
      addresses: {
        company: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
          cityIsUnincorporated: false,
        },
        business: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
        },
        mailing: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
        },
      },
      contact: {
        name: "Jane Doe",
        phone: "+1-415-555-0101",
        email: "jane@acme.example",
        dob: new RFCDate("1985-04-12"),
        title: "CEO",
        address1: "456 Oak Ave",
        city: "Oakland",
        state: "CA",
        postalCode: "94607",
        countryCode: "US",
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { SDKCore } from "@kintsugi-tax/tax-platform-sdk/core.js";
import { tenantedOrganizationsPatchOrganizationDetails } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedOrganizationsPatchOrganizationDetails.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedOrganizationsPatchOrganizationDetails(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    organizationDetailsPatch: {
      businessDetails: {
        businessName: "Acme Inc",
        publicEntityTypeEnum: "LLC",
        dba: "Acme",
        incorporationState: "DE",
        incorporationCountryCode: "US",
        ein: "12-3456789",
        businessDescription: "Sells software",
        firstOperationsDate: new RFCDate("2020-01-15"),
        taxId: "12-3456789",
        homeStateRegistration: "HS-001",
        naics: "541511",
        businessPhone: "+1-415-555-0100",
        businessEmail: "ops@acme.example",
        businessFiscalYearEnd: new RFCDate("2026-12-31"),
        publicAccountingModelEnum: "ACCRUAL",
        businessWebsites: [
          "acme.com",
          "https://shop.acme.com",
        ],
      },
      addresses: {
        company: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
          cityIsUnincorporated: false,
        },
        business: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
        },
        mailing: {
          address1: "123 Main St",
          address2: "Suite 100",
          city: "San Francisco",
          state: "CA",
          postalCode: "94105",
          countryCode: "US",
        },
      },
      contact: {
        name: "Jane Doe",
        phone: "+1-415-555-0101",
        email: "jane@acme.example",
        dob: new RFCDate("1985-04-12"),
        title: "CEO",
        address1: "456 Oak Ave",
        city: "Oakland",
        state: "CA",
        postalCode: "94607",
        countryCode: "US",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedOrganizationsPatchOrganizationDetails failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.PatchOrganizationDetailsRequest](../../models/operations/patchorganizationdetailsrequest.md)                                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.OrganizationProfile](../../models/tenanted/organizationprofile.md)\>**

### Errors

| Error Type             | Status Code            | Content Type           |
| ---------------------- | ---------------------- | ---------------------- |
| tenanted.ErrorEnvelope | 400, 401, 404, 422     | application/json       |
| errors.SDKDefaultError | 4XX, 5XX               | \*/\*                  |

## listOrganizations

List the organizations your credential can access, keyset-paginated and ordered by name. A portfolio credential lists every organization it owns; narrow to one with an `Organization-Id` selector. A user session can pass `membersOnly` to list the organizations it belongs to directly (`true`) or those plus its portfolio organizations (`false`), and `selectedOrganizationId` to show one organization first. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page. Optionally filter by `search` (name substring) and `status`. Each row is lean by default; pass `expand=details` to embed the directory-detail fields (entity type, masked EIN, industry, primary contact, registered-state count, portfolio join date) under `details` in the same call. Pass `expand=filingMetrics` to embed each organization's filing rollup (total, filed, pending approval, overdue and total liability) under `filingMetrics`. Repeat `expand` to embed both.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_organizations" method="get" path="/organizations" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.organizations.listOrganizations({
    selectedOrganizationId: "orgn_12345",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { SDKCore } from "@kintsugi-tax/tax-platform-sdk/core.js";
import { tenantedOrganizationsListOrganizations } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedOrganizationsListOrganizations.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedOrganizationsListOrganizations(sdk, {
    selectedOrganizationId: "orgn_12345",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedOrganizationsListOrganizations failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListOrganizationsRequest](../../models/operations/listorganizationsrequest.md)                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.OrganizationPage](../../models/tenanted/organizationpage.md)\>**

### Errors

| Error Type              | Status Code             | Content Type            |
| ----------------------- | ----------------------- | ----------------------- |
| tenanted.ErrorEnvelope  | 400, 401, 403, 404, 422 | application/json        |
| errors.SDKDefaultError  | 4XX, 5XX                | \*/\*                   |