# Tenanted.Registrations

## Overview

### Available Operations

* [getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet](#getregistrationjurisdictionfieldsregistrationjurisdictionfieldsget) - Get a jurisdiction's registration form
* [listRegistrationJurisdictionsRegistrationJurisdictionsGet](#listregistrationjurisdictionsregistrationjurisdictionsget) - List registration jurisdictions
* [listRegistrationsRegistrationsGet](#listregistrationsregistrationsget) - List registrations
* [createRegistrationRegistrationsPost](#createregistrationregistrationspost) - Create a registration
* [getRegistrationRegistrationsRegistrationIdGet](#getregistrationregistrationsregistrationidget) - Get a registration by id
* [updateRegistrationRegistrationsRegistrationIdPatch](#updateregistrationregistrationsregistrationidpatch) - Update a registration
* [uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost](#uploadregistrationattachmentregistrationsregistrationidattachmentspost) - Upload an attachment for a registration
* [deregisterRegistrationRegistrationsRegistrationIdDeregisterPost](#deregisterregistrationregistrationsregistrationidderegisterpost) - Deregister a registration
* [listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet](#listregistrationosscountriesregistrationsregistrationidosscountriesget) - List a registration's OSS countries

## getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet

Return the fields a jurisdiction requires on a registration: a JSON Schema plus UI metadata for rendering the form. This is reference data shared by every organization, but a valid credential is still required. The schema's property names match the `jurisdictionSpecificFields` you send on a registration create. When the jurisdiction needs no jurisdiction-specific fields, `defaultForm` is `true`, the schema is an empty object and `metadata` is `null`.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_registration_jurisdiction_fields_registration_jurisdiction_fields_get" method="get" path="/registration-jurisdiction-fields" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet({
    countryCode: "US",
    stateCode: "AL",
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
  tenantedRegistrationsGetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsGetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsGetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet(sdk, {
    countryCode: "US",
    stateCode: "AL",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsGetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                    | Type                                                                                                                                                                                         | Required                                                                                                                                                                                     | Description                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                                    | [operations.GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetRequest](../../models/operations/getregistrationjurisdictionfieldsregistrationjurisdictionfieldsgetrequest.md) | :heavy_check_mark:                                                                                                                                                                           | The request object to use for the request.                                                                                                                                                   |
| `options`                                                                                                                                                                                    | RequestOptions                                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                                           | Used to set various options for making HTTP requests.                                                                                                                                        |
| `options.fetchOptions`                                                                                                                                                                       | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                      | :heavy_minus_sign:                                                                                                                                                                           | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.               |
| `options.retries`                                                                                                                                                                            | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                | :heavy_minus_sign:                                                                                                                                                                           | Enables retrying HTTP requests under certain failure conditions.                                                                                                                             |

### Response

**Promise\<[tenanted.JurisdictionFields](../../models/tenanted/jurisdictionfields.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listRegistrationJurisdictionsRegistrationJurisdictionsGet

List the country/state jurisdictions your organizations hold registrations in. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` header to narrow to one. The whole set is returned in one response. `status` takes a comma-separated list and keeps only jurisdictions with a registration in one of those statuses; omit it to include every status.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_registration_jurisdictions_registration_jurisdictions_get" method="get" path="/registration-jurisdictions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.listRegistrationJurisdictionsRegistrationJurisdictionsGet({
    status: "REGISTERED,PROCESSING",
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
import { tenantedRegistrationsListRegistrationJurisdictionsRegistrationJurisdictionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsListRegistrationJurisdictionsRegistrationJurisdictionsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsListRegistrationJurisdictionsRegistrationJurisdictionsGet(sdk, {
    status: "REGISTERED,PROCESSING",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsListRegistrationJurisdictionsRegistrationJurisdictionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest](../../models/operations/listregistrationjurisdictionsregistrationjurisdictionsgetrequest.md)     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.RegistrationJurisdictionList](../../models/tenanted/registrationjurisdictionlist.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listRegistrationsRegistrationsGet

List tax registrations, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Every filter takes a comma-separated list and matches any of the values you send. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` or `previousCursor` to page; `hasMore` and `hasPrevious` report whether a page exists that way. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. None of the sort keys is index-backed, so sorting a large organization's registrations sorts the whole matching set. A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_registrations_registrations_get" method="get" path="/registrations" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.listRegistrationsRegistrationsGet({
    status: "REGISTERED,PROCESSING",
    countryCode: "US,CA",
    stateCode: "CA,NY",
    filingFrequency: "MONTHLY,QUARTERLY",
    taxType: "SALES_TAX,SALES_AND_USE_TAX",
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
import { tenantedRegistrationsListRegistrationsRegistrationsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsListRegistrationsRegistrationsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsListRegistrationsRegistrationsGet(sdk, {
    status: "REGISTERED,PROCESSING",
    countryCode: "US,CA",
    stateCode: "CA,NY",
    filingFrequency: "MONTHLY,QUARTERLY",
    taxType: "SALES_TAX,SALES_AND_USE_TAX",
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
    console.log("tenantedRegistrationsListRegistrationsRegistrationsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListRegistrationsRegistrationsGetRequest](../../models/operations/listregistrationsregistrationsgetrequest.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.RegistrationPage](../../models/tenanted/registrationpage.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## createRegistrationRegistrationsPost

Register in one jurisdiction or record a registration you already hold. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` header to say which organization it belongs to

`registrationImportType` chooses the kind of registration. REGULAR is the default and is a direct registration identified by `countryCode` and `stateCode`. OSS is an EU One Stop Shop scheme, identified by its member state instead. SST is the single Streamlined Sales Tax registration an organization may hold, covering the member states at once

DIRECT_REQUEST asks Kintsugi to obtain a registration you do not yet hold, rather than recording one you already have. Kintsugi resolves the jurisdiction from `countryCode`, `stateCode`, `taxType` and `locality`, opens the registration in PROCESSING for its team to complete, and requires a paid plan that includes managed registrations. A free plan is refused with 403 PLAN_UPGRADE_REQUIRED. A paid plan that does not include managed registrations is refused with 403 FORBIDDEN. A direct request for a use tax jurisdiction by an organization without Use Tax is refused with 403 PLAN_UPGRADE_REQUIRED

Use `POST /registration-preflights` first to see whether an existing registration would cover it

A REGULAR or OSS create can carry the portal sign-in you already hold: `username`, `password`, `securityQuestions`, and on REGULAR a `pin`. A REGULAR create can also carry `accessCode`, `signOnId`, `thirdPartyPassword` or `cdtfaThirdPartyAccessSecurityCode` inside `jurisdictionSpecificFields`, kept only by jurisdictions that ask for them. They are write-only. Sending a value in any of these, or in `thirdPartyPassphrase`, needs the access that `PATCH /registrations/{registrationId}/credentials` needs, else 403 FORBIDDEN, even where the value is not kept. Alabama and Kansas require some of these in `jurisdictionSpecificFields`, so sending that object for either always needs this access. A `null`, or an empty `securityQuestions` list, stores nothing and needs no extra access

An SST registration is write-only on this surface. It records the organization's Streamlined Sales Tax enrollment and sign-in, and unlike a REGULAR or OSS registration it is not returned by `GET /registrations/{registrationId}` or the list

### Example Usage

<!-- UsageSnippet language="typescript" operationID="create_registration_registrations_post" method="post" path="/registrations" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.createRegistrationRegistrationsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    requestBody: {
      registrationImportType: "SST",
      username: "Lloyd.Oberbrunner",
      password: "oh7Iz3pasYnmlYe",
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
import { tenantedRegistrationsCreateRegistrationRegistrationsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsCreateRegistrationRegistrationsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsCreateRegistrationRegistrationsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    requestBody: {
      registrationImportType: "SST",
      username: "Lloyd.Oberbrunner",
      password: "oh7Iz3pasYnmlYe",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsCreateRegistrationRegistrationsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateRegistrationRegistrationsPostRequest](../../models/operations/createregistrationregistrationspostrequest.md)                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CreateRegistrationRegistrationsPostResponse](../../models/operations/createregistrationregistrationspostresponse.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| tenanted.ErrorEnvelope       | 503                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getRegistrationRegistrationsRegistrationIdGet

Fetch a single tax registration by id. Searched across every organization your credential owns, so no selector is needed for a known id. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_registration_registrations__registration_id__get" method="get" path="/registrations/{registration_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.getRegistrationRegistrationsRegistrationIdGet({
    registrationId: "<id>",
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
import { tenantedRegistrationsGetRegistrationRegistrationsRegistrationIdGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsGetRegistrationRegistrationsRegistrationIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsGetRegistrationRegistrationsRegistrationIdGet(sdk, {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsGetRegistrationRegistrationsRegistrationIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetRegistrationRegistrationsRegistrationIdGetRequest](../../models/operations/getregistrationregistrationsregistrationidgetrequest.md)                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Registration](../../models/tenanted/registration.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## updateRegistrationRegistrationsRegistrationIdPatch

Update a registration. This is a partial update: a property you leave out is unchanged, and a date, timestamp or free-text property you send as `null` is cleared. `null` on `filingFrequency`, a boolean or another enum returns 422.

Where Kintsugi derives the first filing period, `createFilingsFrom` is recalculated when `filingFrequency` or `registrationDate` changes. Sending `createFilingsFrom` without changing either returns 400. Changing `registrationDate` to a date after the registration's saved deregistration closure date also returns 400.

Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. The jurisdiction, the lifecycle status and the sign-in credentials are not editable here: a registration cannot be moved to another jurisdiction, and the other two are separate operations.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="update_registration_registrations__registration_id__patch" method="patch" path="/registrations/{registration_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.updateRegistrationRegistrationsRegistrationIdPatch({
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    registrationUpdate: {
      registrationDate: new RFCDate("2026-01-01"),
      registrationEmail: "tax@example.com",
      createFilingsFrom: new RFCDate("2026-01-01"),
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
import { tenantedRegistrationsUpdateRegistrationRegistrationsRegistrationIdPatch } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsUpdateRegistrationRegistrationsRegistrationIdPatch.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsUpdateRegistrationRegistrationsRegistrationIdPatch(sdk, {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    registrationUpdate: {
      registrationDate: new RFCDate("2026-01-01"),
      registrationEmail: "tax@example.com",
      createFilingsFrom: new RFCDate("2026-01-01"),
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsUpdateRegistrationRegistrationsRegistrationIdPatch failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateRegistrationRegistrationsRegistrationIdPatchRequest](../../models/operations/updateregistrationregistrationsregistrationidpatchrequest.md)                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Registration](../../models/tenanted/registration.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost

Attach a file to a registration in the resolved organization, as `multipart/form-data` with the file in the `file` part. Any file type is accepted, up to 10 MB. Returns the stored attachment's metadata. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, and 413 if the file exceeds the size limit.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="upload_registration_attachment_registrations__registration_id__attachments_post" method="post" path="/registrations/{registration_id}/attachments" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { openAsBlob } from "node:fs";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost({
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    bodyUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost: {
      file: await openAsBlob("example.file"),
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
  tenantedRegistrationsUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost.js";
import { openAsBlob } from "node:fs";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost(sdk, {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    bodyUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost: {
      file: await openAsBlob("example.file"),
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                            | Type                                                                                                                                                                                                 | Required                                                                                                                                                                                             | Description                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                                            | [operations.UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostRequest](../../models/operations/uploadregistrationattachmentregistrationsregistrationidattachmentspostrequest.md) | :heavy_check_mark:                                                                                                                                                                                   | The request object to use for the request.                                                                                                                                                           |
| `options`                                                                                                                                                                                            | RequestOptions                                                                                                                                                                                       | :heavy_minus_sign:                                                                                                                                                                                   | Used to set various options for making HTTP requests.                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                                               | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                   | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.                       |
| `options.retries`                                                                                                                                                                                    | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                                                   | Enables retrying HTTP requests under certain failure conditions.                                                                                                                                     |

### Response

**Promise\<[tenanted.RegistrationAttachment](../../models/tenanted/registrationattachment.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| tenanted.ErrorEnvelope            | 400, 401, 403, 404, 409, 413, 422 | application/json                  |
| errors.SDKDefaultError            | 4XX, 5XX                          | \*/\*                             |

## deregisterRegistrationRegistrationsRegistrationIdDeregisterPost

Begin deregistering a registration, moving it into the DEREGISTERING lifecycle status. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization it belongs to. The body must include `closureDate`, `reason`, and `finalReturnAcknowledged`. It may also include `requestId`, a client-minted id for this confirm attempt stored on the audit row.

Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. Returns 403 with code `partner_billing_setup_required` when a live partner-billed client still needs portfolio billing setup. Returns 409 if the registration is in a lifecycle status it cannot be deregistered from. Returns 400 if `closureDate` is before the registration date.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="deregister_registration_registrations__registration_id__deregister_post" method="post" path="/registrations/{registration_id}/deregister" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.deregisterRegistrationRegistrationsRegistrationIdDeregisterPost({
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    deregisterRegistrationRequest: {
      closureDate: new RFCDate("2026-02-15"),
      publicDeregistrationReasonEnum: "CLOSING_NEXUS_IN_STATE",
      finalReturnAcknowledged: true,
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
  tenantedRegistrationsDeregisterRegistrationRegistrationsRegistrationIdDeregisterPost,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsDeregisterRegistrationRegistrationsRegistrationIdDeregisterPost.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsDeregisterRegistrationRegistrationsRegistrationIdDeregisterPost(sdk, {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    deregisterRegistrationRequest: {
      closureDate: new RFCDate("2026-02-15"),
      publicDeregistrationReasonEnum: "CLOSING_NEXUS_IN_STATE",
      finalReturnAcknowledged: true,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsDeregisterRegistrationRegistrationsRegistrationIdDeregisterPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                              | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                              | [operations.DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest](../../models/operations/deregisterregistrationregistrationsregistrationidderegisterpostrequest.md) | :heavy_check_mark:                                                                                                                                                                     | The request object to use for the request.                                                                                                                                             |
| `options`                                                                                                                                                                              | RequestOptions                                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                                     | Used to set various options for making HTTP requests.                                                                                                                                  |
| `options.fetchOptions`                                                                                                                                                                 | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                | :heavy_minus_sign:                                                                                                                                                                     | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.         |
| `options.retries`                                                                                                                                                                      | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                     | Enables retrying HTTP requests under certain failure conditions.                                                                                                                       |

### Response

**Promise\<[tenanted.Registration](../../models/tenanted/registration.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet

List the EU member states an EU One Stop Shop registration covers. Searched across every organization your credential owns, so no selector is needed for a known id. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. A registration that is not an EU OSS scheme returns an empty list.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_registration_oss_countries_registrations__registration_id__oss_countries_get" method="get" path="/registrations/{registration_id}/oss-countries" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.registrations.listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet({
    registrationId: "<id>",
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
  tenantedRegistrationsListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedRegistrationsListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedRegistrationsListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet(sdk, {
    registrationId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedRegistrationsListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                            | Type                                                                                                                                                                                                 | Required                                                                                                                                                                                             | Description                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                                            | [operations.ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetRequest](../../models/operations/listregistrationosscountriesregistrationsregistrationidosscountriesgetrequest.md) | :heavy_check_mark:                                                                                                                                                                                   | The request object to use for the request.                                                                                                                                                           |
| `options`                                                                                                                                                                                            | RequestOptions                                                                                                                                                                                       | :heavy_minus_sign:                                                                                                                                                                                   | Used to set various options for making HTTP requests.                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                                               | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                   | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.                       |
| `options.retries`                                                                                                                                                                                    | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                                                   | Enables retrying HTTP requests under certain failure conditions.                                                                                                                                     |

### Response

**Promise\<[tenanted.RegistrationOssCountryList](../../models/tenanted/registrationosscountrylist.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |