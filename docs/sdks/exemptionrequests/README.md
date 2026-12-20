# Tenanted.ExemptionRequests

## Overview

### Available Operations

* [createExemptionRequestExemptionRequestsPost](#createexemptionrequestexemptionrequestspost) - Create an exemption request
* [listExemptionRequestsExemptionRequestsGet](#listexemptionrequestsexemptionrequestsget) - List exemption requests
* [listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet](#listexemptionrequestcertificatesexemptionrequestsrequestidcertificatesget) - List an exemption request's certificates
* [resendExemptionRequestExemptionRequestsRequestIdResendPost](#resendexemptionrequestexemptionrequestsrequestidresendpost) - Resend an exemption request's upload link

## createExemptionRequestExemptionRequestsPost

Create an exemption-certificate request in the resolved organization and email the customer at `customerEmail` a link to upload their certificate. `customerId` links the request to a customer in that organization. Returns 403 `plan_upgrade_required` when the organization needs a paid plan, or 403 `forbidden` when its plan does not include exemption certificate management. The returned request starts in status `SENT` with every jurisdiction `PENDING_NO_SUBMISSION`.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="create_exemption_request_exemption_requests_post" method="post" path="/exemption-requests" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptionRequests.createExemptionRequestExemptionRequestsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionRequestCreate: {
      customerId: "cust_2mNpQr7Ls8f3k",
      customerEmail: "buyer@example.com",
      jurisdictions: [
        "CA",
        "NY",
      ],
      notesForCustomer: "Please upload your resale certificate.",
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
import { tenantedExemptionRequestsCreateExemptionRequestExemptionRequestsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionRequestsCreateExemptionRequestExemptionRequestsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionRequestsCreateExemptionRequestExemptionRequestsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionRequestCreate: {
      customerId: "cust_2mNpQr7Ls8f3k",
      customerEmail: "buyer@example.com",
      jurisdictions: [
        "CA",
        "NY",
      ],
      notesForCustomer: "Please upload your resale certificate.",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionRequestsCreateExemptionRequestExemptionRequestsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateExemptionRequestExemptionRequestsPostRequest](../../models/operations/createexemptionrequestexemptionrequestspostrequest.md)                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ExemptionRequest](../../models/tenanted/exemptionrequest.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listExemptionRequestsExemptionRequestsGet

List exemption requests, newest first. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Optional `status` filters by lifecycle status, and optional `jurisdiction` (a two-letter US state code) returns only requests that include it. Returns an empty list when there are no matching requests.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_exemption_requests_exemption_requests_get" method="get" path="/exemption-requests" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptionRequests.listExemptionRequestsExemptionRequestsGet({
    status: "SENT",
    jurisdiction: "CA",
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
import { tenantedExemptionRequestsListExemptionRequestsExemptionRequestsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionRequestsListExemptionRequestsExemptionRequestsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionRequestsListExemptionRequestsExemptionRequestsGet(sdk, {
    status: "SENT",
    jurisdiction: "CA",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionRequestsListExemptionRequestsExemptionRequestsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListExemptionRequestsExemptionRequestsGetRequest](../../models/operations/listexemptionrequestsexemptionrequestsgetrequest.md)                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ExemptionRequest[]](../../models/.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet

List the certificates uploaded against one exemption request, newest first. Searched across every organization your credential owns, so no selector is needed for a known request. Returns an empty list when the request has no certificates, and 404 if the request does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_exemption_request_certificates_exemption_requests__request_id__certificates_get" method="get" path="/exemption-requests/{request_id}/certificates" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptionRequests.listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet({
    requestId: "<id>",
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
import {
  tenantedExemptionRequestsListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionRequestsListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionRequestsListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet(sdk, {
    requestId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionRequestsListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                                  | Type                                                                                                                                                                                                       | Required                                                                                                                                                                                                   | Description                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                                                  | [operations.ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetRequest](../../models/operations/listexemptionrequestcertificatesexemptionrequestsrequestidcertificatesgetrequest.md) | :heavy_check_mark:                                                                                                                                                                                         | The request object to use for the request.                                                                                                                                                                 |
| `options`                                                                                                                                                                                                  | RequestOptions                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                         | Used to set various options for making HTTP requests.                                                                                                                                                      |
| `options.fetchOptions`                                                                                                                                                                                     | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                                    | :heavy_minus_sign:                                                                                                                                                                                         | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.                             |
| `options.retries`                                                                                                                                                                                          | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                         | Enables retrying HTTP requests under certain failure conditions.                                                                                                                                           |

### Response

**Promise\<[tenanted.ExemptionRequestCertificate[]](../../models/.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## resendExemptionRequestExemptionRequestsRequestIdResendPost

Mint a fresh upload link, extend it for another 60 days, email it to the customer, and return the updated request. Allowed once per request, and only while the request is partially completed; the status is unchanged. Send an optional `notesForCustomer` in the body to replace the note in the resend email (a `null` clears it); omit the body to reuse the request's stored note. Returns 409 if the request is ineligible or has already been resent, 403 `plan_upgrade_required` when the organization needs a paid plan, or 403 `forbidden` when its plan does not include exemption certificate management, and 503 if the email could not be sent (the request is left resendable).

### Example Usage

<!-- UsageSnippet language="typescript" operationID="resend_exemption_request_exemption_requests__request_id__resend_post" method="post" path="/exemption-requests/{request_id}/resend" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptionRequests.resendExemptionRequestExemptionRequestsRequestIdResendPost({
    requestId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionRequestResend: {
      notesForCustomer: "Reminder: please upload your resale certificate.",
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
import {
  tenantedExemptionRequestsResendExemptionRequestExemptionRequestsRequestIdResendPost,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionRequestsResendExemptionRequestExemptionRequestsRequestIdResendPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionRequestsResendExemptionRequestExemptionRequestsRequestIdResendPost(sdk, {
    requestId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionRequestResend: {
      notesForCustomer: "Reminder: please upload your resale certificate.",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionRequestsResendExemptionRequestExemptionRequestsRequestIdResendPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ResendExemptionRequestExemptionRequestsRequestIdResendPostRequest](../../models/operations/resendexemptionrequestexemptionrequestsrequestidresendpostrequest.md)   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ExemptionRequest](../../models/tenanted/exemptionrequest.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| tenanted.ErrorEnvelope       | 503                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |