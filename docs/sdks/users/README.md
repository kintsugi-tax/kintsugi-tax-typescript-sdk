# Tenanted.Users

## Overview

### Available Operations

* [listUsersUsersGet](#listusersusersget) - List organization users

## listUsersUsersGet

List the people attached to one organization: its members, plus anyone who has been invited and has not accepted yet (`status` `PENDING`). Rows are ordered by email. Requires a user credential (an API key is rejected) that is an Owner or Admin of the organization. Select a client organization with `Organization-Id`; omit `Organization-Id` when the bearer is an Owner or Admin of exactly one portfolio to list the partner firm team instead. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_users_users_get" method="get" path="/users" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK();

async function run() {
  const result = await sdk.tenanted.users.listUsersUsersGet({
    httpBearer: "<YOUR_BEARER_TOKEN_HERE>",
  }, {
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
import { tenantedUsersListUsersUsersGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedUsersListUsersUsersGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore();

async function run() {
  const res = await tenantedUsersListUsersUsersGet(sdk, {
    httpBearer: "<YOUR_BEARER_TOKEN_HERE>",
  }, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedUsersListUsersUsersGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListUsersUsersGetRequest](../../models/operations/listusersusersgetrequest.md)                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `security`                                                                                                                                                                     | [operations.ListUsersUsersGetSecurity](../../models/operations/listusersusersgetsecurity.md)                                                                                   | :heavy_check_mark:                                                                                                                                                             | The security requirements to use for the request.                                                                                                                              |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.OrgUserPage](../../models/tenanted/orguserpage.md)\>**

### Errors

| Error Type              | Status Code             | Content Type            |
| ----------------------- | ----------------------- | ----------------------- |
| tenanted.ErrorEnvelope  | 400, 401, 403, 404, 422 | application/json        |
| tenanted.ErrorEnvelope  | 503                     | application/json        |
| errors.SDKDefaultError  | 4XX, 5XX                | \*/\*                   |