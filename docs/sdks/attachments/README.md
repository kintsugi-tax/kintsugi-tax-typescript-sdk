# Tenanted.Attachments

## Overview

### Available Operations

* [listAttachmentsAttachmentsGet](#listattachmentsattachmentsget) - List attachments for a related entity

## listAttachmentsAttachmentsGet

List the attachments held against one related entity, most recent first. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. `relatedEntityId` and `relatedEntityType` are both required; the type is `EXEMPTION`, `FILING`, `FILING_DOCUMENT` or `REGISTRATION`. A `REGISTRATION` listing returns every attachment stored on that registration that your organizations own, whoever uploaded it. Returns an empty list when the entity has no attachments, or is not one your credential can access.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_attachments_attachments_get" method="get" path="/attachments" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.attachments.listAttachmentsAttachmentsGet({
    relatedEntityId: "exmp_2mNpQr7Ls8f3k",
    relatedEntityType: "EXEMPTION",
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
import { tenantedAttachmentsListAttachmentsAttachmentsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedAttachmentsListAttachmentsAttachmentsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedAttachmentsListAttachmentsAttachmentsGet(sdk, {
    relatedEntityId: "exmp_2mNpQr7Ls8f3k",
    relatedEntityType: "EXEMPTION",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedAttachmentsListAttachmentsAttachmentsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAttachmentsAttachmentsGetRequest](../../models/operations/listattachmentsattachmentsgetrequest.md)                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Attachment[]](../../models/.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |