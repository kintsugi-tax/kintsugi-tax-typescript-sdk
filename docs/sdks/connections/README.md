# Tenanted.Connections

## Overview

### Available Operations

* [listConnectionsConnectionsGet](#listconnectionsconnectionsget) - List connections
* [enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost](#enabletaxcollectionconnectionsconnidenabletaxcollectionpost) - Enable tax collection on a connection

## listConnectionsConnectionsGet

List connections across every organization your credential can access (portfolio-wide), keyset-paginated. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page. Each connection maps a platform entity (`platformEntityId`) to an organization (`organizationId`), so an integration can discover which entity belongs to which org. Optionally narrow with `status` / `source` and order with `sort` / `order`; a cursor is only valid for the sort, the filters, AND the organization scope it was issued under -- change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_connections_connections_get" method="get" path="/connections" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.connections.listConnectionsConnectionsGet({
    status: "ACTIVE,CONNECTION_ERROR",
    source: "SHOPIFY,QUICKBOOKS",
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
import { tenantedConnectionsListConnectionsConnectionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedConnectionsListConnectionsConnectionsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedConnectionsListConnectionsConnectionsGet(sdk, {
    status: "ACTIVE,CONNECTION_ERROR",
    source: "SHOPIFY,QUICKBOOKS",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedConnectionsListConnectionsConnectionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListConnectionsConnectionsGetRequest](../../models/operations/listconnectionsconnectionsgetrequest.md)                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ConnectionPage](../../models/tenanted/connectionpage.md)\>**

### Errors

| Error Type              | Status Code             | Content Type            |
| ----------------------- | ----------------------- | ----------------------- |
| tenanted.ErrorEnvelope  | 400, 401, 403, 404, 422 | application/json        |
| errors.SDKDefaultError  | 4XX, 5XX                | \*/\*                   |

## enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost

Enable tax calculation (L2) on a connection. A no-op that returns the connection's settings unchanged if it is already enabled. Returns 400 if the connection is not ready for tax calculation or has opted out of tax collection, or if the connected platform needs a setting changed first, such as a missing Saleor app permission. Returns 403 if the connection is an Ordway connection your credential is not permitted to enable L2 on. Returns 404 if the connection does not exist or belongs to an organization your credential cannot access. A multi-org credential must send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector, or gets a 400. Returns 503 if a per-connector tax-provisioning call fails, or while another tax change for the same Saleor store is running; retrying may succeed. The optional body takes `viaL2Checklist` and `requestId`.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="enable_tax_collection_connections__conn_id__enable_tax_collection_post" method="post" path="/connections/{conn_id}/enable-tax-collection" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.connections.enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost({
    connId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    connectionTaxCollectionRequest: {
      requestId: "b3f2c1a0-1e2d-4a3b-9c8d-7e6f5a4b3c2d",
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
import { tenantedConnectionsEnableTaxCollectionConnectionsConnIdEnableTaxCollectionPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedConnectionsEnableTaxCollectionConnectionsConnIdEnableTaxCollectionPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedConnectionsEnableTaxCollectionConnectionsConnIdEnableTaxCollectionPost(sdk, {
    connId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    connectionTaxCollectionRequest: {
      requestId: "b3f2c1a0-1e2d-4a3b-9c8d-7e6f5a4b3c2d",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedConnectionsEnableTaxCollectionConnectionsConnIdEnableTaxCollectionPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostRequest](../../models/operations/enabletaxcollectionconnectionsconnidenabletaxcollectionpostrequest.md) | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ConnectionSettings](../../models/tenanted/connectionsettings.md)\>**

### Errors

| Error Type              | Status Code             | Content Type            |
| ----------------------- | ----------------------- | ----------------------- |
| tenanted.ErrorEnvelope  | 400, 401, 403, 404, 422 | application/json        |
| tenanted.ErrorEnvelope  | 503                     | application/json        |
| errors.SDKDefaultError  | 4XX, 5XX                | \*/\*                   |