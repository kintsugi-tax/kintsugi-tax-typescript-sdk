# Tenanted.Filings

## Overview

### Available Operations

* [listFilingsFilingsGet](#listfilingsfilingsget) - List filings
* [createBackFilingRequestFilingsBackFilingRequestPost](#createbackfilingrequestfilingsbackfilingrequestpost) - Request back-filings
* [getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet](#getbackfilingrequestoptionsfilingsbackfilingrequestoptionsget) - List back-filing request options
* [getBackFilingTermsFilingsBackFilingTermsCurrentGet](#getbackfilingtermsfilingsbackfilingtermscurrentget) - Get the current back-filing terms
* [getFilingsSummaryFilingsSummaryGet](#getfilingssummaryfilingssummaryget) - Summarize filings
* [getFilingFilingsFilingIdGet](#getfilingfilingsfilingidget) - Get a filing by id
* [approveFilingFilingsFilingIdApprovePost](#approvefilingfilingsfilingidapprovepost) - Approve a filing
* [getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet](#getpaymentinstructionsfilingsfilingidpaymentinstructionsget) - Get a filing's payment instructions

## listFilingsFilingsGet

List filings, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Every list filter takes a comma-separated list and matches any of the values you send. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor`/`previousCursor` to page. Pass `search` to match organization name, state name or state code. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. None of the sort keys is index-backed, so sorting a large scope sorts the whole matching set. Pass `expand=salesBreakdown`, `expand=vatRecovery`, `expand=artifacts` and/or `expand=preparedReturn` to embed those buckets on each row; omitted otherwise. A cursor is only valid for the sort, the filters, the search AND the organization scope it was issued under; change any of them and start again from the first page. `expand` does not affect which filings are returned, so a cursor stays valid whether or not you pass it. Filings marked do-not-file (skipped under an organization or registration do-not-file setting) are excluded from this list and from the summary counts.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_filings_filings_get" method="get" path="/filings" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.listFilingsFilingsGet({
    status: "UNFILED,FILING",
    countryCode: "US,CA",
    stateCode: "CA,NY",
    filingCategory: "REGULAR,BACK_FILING",
    taxType: "SALES_TAX",
    managedBy: "PARTNER",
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
import { tenantedFilingsListFilingsFilingsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsListFilingsFilingsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsListFilingsFilingsGet(sdk, {
    status: "UNFILED,FILING",
    countryCode: "US,CA",
    stateCode: "CA,NY",
    filingCategory: "REGULAR,BACK_FILING",
    taxType: "SALES_TAX",
    managedBy: "PARTNER",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsListFilingsFilingsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListFilingsFilingsGetRequest](../../models/operations/listfilingsfilingsgetrequest.md)                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.FilingPage](../../models/tenanted/filingpage.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## createBackFilingRequestFilingsBackFilingRequestPost

Create unapproved BACK_FILING rows for the requested registrations and periods. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization to create them in; the periods must be within the eligible options from `GET /filings/backFilingRequest/options`. Returns 404 when a registration is not visible, 400 when a requested period is invalid or out of bounds, 403 PLAN_UPGRADE_REQUIRED when the organization is on a free plan, and 403 FORBIDDEN when the organization's plan does not include managed filings.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="create_back_filing_request_filings_backFilingRequest_post" method="post" path="/filings/backFilingRequest" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.createBackFilingRequestFilingsBackFilingRequestPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    backFilingRequestCreate: {
      requests: [],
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
import { tenantedFilingsCreateBackFilingRequestFilingsBackFilingRequestPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsCreateBackFilingRequestFilingsBackFilingRequestPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsCreateBackFilingRequestFilingsBackFilingRequestPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    backFilingRequestCreate: {
      requests: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsCreateBackFilingRequestFilingsBackFilingRequestPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateBackFilingRequestFilingsBackFilingRequestPostRequest](../../models/operations/createbackfilingrequestfilingsbackfilingrequestpostrequest.md)                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.BackFilingRequestResult](../../models/tenanted/backfilingrequestresult.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet

List the registrations and open periods eligible for a customer back-filing request, across every organization your credential owns; send an `Organization-Id` selector to narrow to one. An organization with nothing eligible contributes no registrations rather than failing the read.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_back_filing_request_options_filings_backFilingRequest_options_get" method="get" path="/filings/backFilingRequest/options" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet({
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
import { tenantedFilingsGetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsGetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsGetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsGetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                          | Type                                                                                                                                                                               | Required                                                                                                                                                                           | Description                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                          | [operations.GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetRequest](../../models/operations/getbackfilingrequestoptionsfilingsbackfilingrequestoptionsgetrequest.md) | :heavy_check_mark:                                                                                                                                                                 | The request object to use for the request.                                                                                                                                         |
| `options`                                                                                                                                                                          | RequestOptions                                                                                                                                                                     | :heavy_minus_sign:                                                                                                                                                                 | Used to set various options for making HTTP requests.                                                                                                                              |
| `options.fetchOptions`                                                                                                                                                             | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                            | :heavy_minus_sign:                                                                                                                                                                 | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.     |
| `options.retries`                                                                                                                                                                  | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                      | :heavy_minus_sign:                                                                                                                                                                 | Enables retrying HTTP requests under certain failure conditions.                                                                                                                   |

### Response

**Promise\<[tenanted.BackFilingRequestOptions](../../models/tenanted/backfilingrequestoptions.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getBackFilingTermsFilingsBackFilingTermsCurrentGet

Return the current back-filing terms shown before approving a BACK_FILING. This is global reference data, but a valid credential is still required. Returns 404 when no terms are published.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_back_filing_terms_filings_backFilingTerms_current_get" method="get" path="/filings/backFilingTerms/current" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.getBackFilingTermsFilingsBackFilingTermsCurrentGet({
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
import { tenantedFilingsGetBackFilingTermsFilingsBackFilingTermsCurrentGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsGetBackFilingTermsFilingsBackFilingTermsCurrentGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsGetBackFilingTermsFilingsBackFilingTermsCurrentGet(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsGetBackFilingTermsFilingsBackFilingTermsCurrentGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetBackFilingTermsFilingsBackFilingTermsCurrentGetRequest](../../models/operations/getbackfilingtermsfilingsbackfilingtermscurrentgetrequest.md)                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.BackFilingTerms](../../models/tenanted/backfilingterms.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getFilingsSummaryFilingsSummaryGet

Count filings by lifecycle status and total the scope's tax across every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. A status with no filings is omitted rather than reported as zero. Pass `managedBy` to count only the filings that one party files. For a portfolio caller, `managedBy=PARTNER` counts only the filings that one of the caller's portfolios files. A portfolio caller whose portfolios all fail the plan check gets 403 when only `PARTNER` is sent.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_filings_summary_filings_summary_get" method="get" path="/filings/summary" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.getFilingsSummaryFilingsSummaryGet({
    managedBy: "PARTNER",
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
import { tenantedFilingsGetFilingsSummaryFilingsSummaryGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsGetFilingsSummaryFilingsSummaryGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsGetFilingsSummaryFilingsSummaryGet(sdk, {
    managedBy: "PARTNER",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsGetFilingsSummaryFilingsSummaryGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetFilingsSummaryFilingsSummaryGetRequest](../../models/operations/getfilingssummaryfilingssummarygetrequest.md)                                                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.FilingsSummary](../../models/tenanted/filingssummary.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getFilingFilingsFilingIdGet

Fetch a single filing by id. Searched across every organization your credential owns, so no selector is needed for a known id. Pass `expand=salesBreakdown`, `expand=vatRecovery`, `expand=artifacts` and/or `expand=preparedReturn` to embed those buckets; omitted otherwise. Returns 404 if the filing does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_filing_filings__filing_id__get" method="get" path="/filings/{filing_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.getFilingFilingsFilingIdGet({
    filingId: "<id>",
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
import { tenantedFilingsGetFilingFilingsFilingIdGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsGetFilingFilingsFilingIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsGetFilingFilingsFilingIdGet(sdk, {
    filingId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsGetFilingFilingsFilingIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetFilingFilingsFilingIdGetRequest](../../models/operations/getfilingfilingsfilingidgetrequest.md)                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Filing](../../models/tenanted/filing.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## approveFilingFilingsFilingIdApprovePost

Approve a filing, moving it into the FILING lifecycle and locking its transactions. Requires an ADMIN or OWNER credential; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization it belongs to. Approving a BACK_FILING with published terms requires `backFilingTermsId`. Pass `autoFile: true` to also turn on the organization's auto-file setting as part of the approval (applied only after it succeeds); omit it to leave the setting unchanged.

Approving a filing that is not UNFILED or PAUSED is a no-op and returns the filing unchanged. Returns 404 if the filing does not exist or belongs to an organization your credential cannot access, 403 if its jurisdiction is not enabled, 403 PLAN_UPGRADE_REQUIRED when the organization is on a free plan, 403 FORBIDDEN when the organization's plan does not include managed filings, 409 `conflict` if a filing already exists for the period, and 409 `recalculation_in_progress` while the filing is being recalculated or updated; retry that one after a moment.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="approve_filing_filings__filing_id__approve_post" method="post" path="/filings/{filing_id}/approve" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.approveFilingFilingsFilingIdApprovePost({
    filingId: "<id>",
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
import { tenantedFilingsApproveFilingFilingsFilingIdApprovePost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsApproveFilingFilingsFilingIdApprovePost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsApproveFilingFilingsFilingIdApprovePost(sdk, {
    filingId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsApproveFilingFilingsFilingIdApprovePost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ApproveFilingFilingsFilingIdApprovePostRequest](../../models/operations/approvefilingfilingsfilingidapprovepostrequest.md)                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Filing](../../models/tenanted/filing.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet

Fetch the latest payment instructions sent for a filing whose tax you pay to the tax authority yourself, with every payment receipt uploaded for the filing. Searched across every organization your credential owns, so no selector is needed for a known id. Download a receipt through `GET /attachments/{id}/download`. Returns 404 if the filing does not exist, belongs to an organization your credential cannot access, or has no payment instructions.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_payment_instructions_filings__filing_id__paymentInstructions_get" method="get" path="/filings/{filing_id}/paymentInstructions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.filings.getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet({
    filingId: "<id>",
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
import { tenantedFilingsGetPaymentInstructionsFilingsFilingIdPaymentInstructionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedFilingsGetPaymentInstructionsFilingsFilingIdPaymentInstructionsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedFilingsGetPaymentInstructionsFilingsFilingIdPaymentInstructionsGet(sdk, {
    filingId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedFilingsGetPaymentInstructionsFilingsFilingIdPaymentInstructionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetRequest](../../models/operations/getpaymentinstructionsfilingsfilingidpaymentinstructionsgetrequest.md) | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.FilingPaymentInstructions](../../models/tenanted/filingpaymentinstructions.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |