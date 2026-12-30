# Tenanted.Exemptions

## Overview

### Available Operations

* [createExemptionExemptionsPost](#createexemptionexemptionspost) - Create an exemption
* [listExemptionsExemptionsGet](#listexemptionsexemptionsget) - List exemptions
* [getExemptionExemptionsExemptionIdGet](#getexemptionexemptionsexemptionidget) - Get an exemption by id
* [updateExemptionExemptionsExemptionIdPatch](#updateexemptionexemptionsexemptionidpatch) - Update an exemption
* [archiveExemptionExemptionsExemptionIdDelete](#archiveexemptionexemptionsexemptioniddelete) - Archive an exemption
* [uploadExemptionCertificateExemptionsExemptionIdCertificatesPost](#uploadexemptioncertificateexemptionsexemptionidcertificatespost) - Upload an exemption certificate
* [downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet](#downloadexemptioncertificateexemptionsexemptionidcertificatescertificateidget) - Download an exemption certificate

## createExemptionExemptionsPost

Create an exemption in the resolved organization. `customerId` is required and must belong to that organization; so must `transactionId` when you send one. `source` is not accepted on the body: an exemption created through this API is always recorded with source API. ARCHIVED is not an accepted `status` here; an archived exemption is absent from every read on this API.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="create_exemption_exemptions_post" method="post" path="/exemptions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.createExemptionExemptionsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionCreate: {
      publicExemptionTypeEnum: "customer",
      jurisdictionUsePercent: "25.00",
      startDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      countryCode: "US",
      jurisdiction: "CA",
      fein: "12-3456789",
      salesTaxId: "ST-98765",
      customerId: "cust_2mNpQr7Ls8f3k",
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
import { tenantedExemptionsCreateExemptionExemptionsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsCreateExemptionExemptionsPost.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsCreateExemptionExemptionsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionCreate: {
      publicExemptionTypeEnum: "customer",
      jurisdictionUsePercent: "25.00",
      startDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      countryCode: "US",
      jurisdiction: "CA",
      fein: "12-3456789",
      salesTaxId: "ST-98765",
      customerId: "cust_2mNpQr7Ls8f3k",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsCreateExemptionExemptionsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateExemptionExemptionsPostRequest](../../models/operations/createexemptionexemptionspostrequest.md)                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Exemption](../../models/tenanted/exemption.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listExemptionsExemptionsGet

List exemptions, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Filter to one customer's exemptions with `customerId`, and to a country, jurisdiction, validity start or end date, connection, or a customer name / email substring with the matching parameter. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. `sort=customerName` orders by the owning customer's name. Pass `expand=customer` to embed the owning customer's `companyName` and `customerName` under `customer` on each row. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` or `previousCursor` to page; `hasMore` and `hasPrevious` report whether a page exists that way. Archived exemptions are excluded. A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page. `expand` does not affect which exemptions are returned, so a cursor stays valid whether or not you pass it.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_exemptions_exemptions_get" method="get" path="/exemptions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.listExemptionsExemptionsGet({
    status: "ACTIVE,EXPIRED",
    exemptionType: "customer,wholesale",
    country: "US,CA",
    jurisdiction: "CA",
    startDate: new RFCDate("2026-01-01"),
    endDate: new RFCDate("2026-12-31"),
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
import { tenantedExemptionsListExemptionsExemptionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsListExemptionsExemptionsGet.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsListExemptionsExemptionsGet(sdk, {
    status: "ACTIVE,EXPIRED",
    exemptionType: "customer,wholesale",
    country: "US,CA",
    jurisdiction: "CA",
    startDate: new RFCDate("2026-01-01"),
    endDate: new RFCDate("2026-12-31"),
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsListExemptionsExemptionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListExemptionsExemptionsGetRequest](../../models/operations/listexemptionsexemptionsgetrequest.md)                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.ExemptionPage](../../models/tenanted/exemptionpage.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getExemptionExemptionsExemptionIdGet

Fetch a single exemption by id. Searched across every organization your credential owns, so no selector is needed for a known id. Pass `expand=customer` to embed the owning customer's `companyName` and `customerName` under `customer`. Returns 404 if the exemption does not exist, is archived, or belongs to an organization your credential cannot access, so the API never confirms an id exists.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_exemption_exemptions__exemption_id__get" method="get" path="/exemptions/{exemption_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.getExemptionExemptionsExemptionIdGet({
    exemptionId: "<id>",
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
import { tenantedExemptionsGetExemptionExemptionsExemptionIdGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsGetExemptionExemptionsExemptionIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsGetExemptionExemptionsExemptionIdGet(sdk, {
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsGetExemptionExemptionsExemptionIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetExemptionExemptionsExemptionIdGetRequest](../../models/operations/getexemptionexemptionsexemptionidgetrequest.md)                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Exemption](../../models/tenanted/exemption.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## updateExemptionExemptionsExemptionIdPatch

Update an exemption in the resolved organization. Only the fields you send are applied, except `status` and `endDate`, which can also follow from other changes (see each field); send `endDate`, `fein` or `salesTaxId` as `null` to clear it. A Regular long-term MPU exemption cannot clear `endDate`. `customerId`, `exemptionType`, `countryCode` and `jurisdiction` cannot be changed, since they define which exemption this is: create a new exemption instead. Sending `reseller` as `true` on an ACTIVE exemption marks its customer a reseller, which can change the `exemptionType` of this and the customer's other active exemptions to `wholesale`. An exemption that is or becomes ACTIVE has the transactions it covers requeued for tax recalculation, which happens after this call returns.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="update_exemption_exemptions__exemption_id__patch" method="patch" path="/exemptions/{exemption_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.updateExemptionExemptionsExemptionIdPatch({
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionUpdate: {
      startDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      fein: "12-3456789",
      salesTaxId: "ST-98765",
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
import { tenantedExemptionsUpdateExemptionExemptionsExemptionIdPatch } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsUpdateExemptionExemptionsExemptionIdPatch.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsUpdateExemptionExemptionsExemptionIdPatch(sdk, {
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    exemptionUpdate: {
      startDate: new RFCDate("2026-01-01"),
      endDate: new RFCDate("2026-12-31"),
      fein: "12-3456789",
      salesTaxId: "ST-98765",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsUpdateExemptionExemptionsExemptionIdPatch failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateExemptionExemptionsExemptionIdPatchRequest](../../models/operations/updateexemptionexemptionsexemptionidpatchrequest.md)                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Exemption](../../models/tenanted/exemption.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## archiveExemptionExemptionsExemptionIdDelete

Archive an exemption in the resolved organization. Archiving is a soft delete: the exemption is retained but removed from this API, so afterwards it is absent from `GET /exemptions` and returns 404 from every read and write, and it stops being applied by tax calculation. Returns 404 if the exemption does not exist, is already archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="archive_exemption_exemptions__exemption_id__delete" method="delete" path="/exemptions/{exemption_id}" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  await sdk.tenanted.exemptions.archiveExemptionExemptionsExemptionIdDelete({
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { SDKCore } from "@kintsugi-tax/tax-platform-sdk/core.js";
import { tenantedExemptionsArchiveExemptionExemptionsExemptionIdDelete } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsArchiveExemptionExemptionsExemptionIdDelete.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsArchiveExemptionExemptionsExemptionIdDelete(sdk, {
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("tenantedExemptionsArchiveExemptionExemptionsExemptionIdDelete failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ArchiveExemptionExemptionsExemptionIdDeleteRequest](../../models/operations/archiveexemptionexemptionsexemptioniddeleterequest.md)                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## uploadExemptionCertificateExemptionsExemptionIdCertificatesPost

Attach a certificate document to an exemption in the resolved organization, as `multipart/form-data` with the file in the `file` part. The file must be a PDF and at most 10 MB. Returns the stored certificate's metadata; fetch its bytes with `GET /exemptions/{exemptionId}/certificates/{certificateId}`. Returns 404 if the exemption does not exist, is archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="upload_exemption_certificate_exemptions__exemption_id__certificates_post" method="post" path="/exemptions/{exemption_id}/certificates" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { openAsBlob } from "node:fs";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.uploadExemptionCertificateExemptionsExemptionIdCertificatesPost({
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    bodyUploadExemptionCertificateExemptionsExemptionIdCertificatesPost: {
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
  tenantedExemptionsUploadExemptionCertificateExemptionsExemptionIdCertificatesPost,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsUploadExemptionCertificateExemptionsExemptionIdCertificatesPost.js";
import { openAsBlob } from "node:fs";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsUploadExemptionCertificateExemptionsExemptionIdCertificatesPost(sdk, {
    exemptionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    bodyUploadExemptionCertificateExemptionsExemptionIdCertificatesPost: {
      file: await openAsBlob("example.file"),
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsUploadExemptionCertificateExemptionsExemptionIdCertificatesPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                              | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request`                                                                                                                                                                              | [operations.UploadExemptionCertificateExemptionsExemptionIdCertificatesPostRequest](../../models/operations/uploadexemptioncertificateexemptionsexemptionidcertificatespostrequest.md) | :heavy_check_mark:                                                                                                                                                                     | The request object to use for the request.                                                                                                                                             |
| `options`                                                                                                                                                                              | RequestOptions                                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                                     | Used to set various options for making HTTP requests.                                                                                                                                  |
| `options.fetchOptions`                                                                                                                                                                 | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                | :heavy_minus_sign:                                                                                                                                                                     | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.         |
| `options.retries`                                                                                                                                                                      | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                     | Enables retrying HTTP requests under certain failure conditions.                                                                                                                       |

### Response

**Promise\<[tenanted.ExemptionCertificate](../../models/tenanted/exemptioncertificate.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| tenanted.ErrorEnvelope            | 400, 401, 403, 404, 409, 413, 422 | application/json                  |
| errors.SDKDefaultError            | 4XX, 5XX                          | \*/\*                             |

## downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet

Return a certificate's metadata and a short-lived URL to download its bytes. Searched across every organization your credential owns, so no selector is needed for a known id. Fetch `downloadUrl` directly with a GET; it expires after `expiresInSeconds`. Returns 404 if the exemption or the certificate does not exist, is archived, or belongs to an organization your credential cannot access, or if the certificate is not attached to this exemption.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="download_exemption_certificate_exemptions__exemption_id__certificates__certificate_id__get" method="get" path="/exemptions/{exemption_id}/certificates/{certificate_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.exemptions.downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet({
    exemptionId: "<id>",
    certificateId: "<id>",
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
  tenantedExemptionsDownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet,
} from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedExemptionsDownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedExemptionsDownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet(sdk, {
    exemptionId: "<id>",
    certificateId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedExemptionsDownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                                          | Type                                                                                                                                                                                                               | Required                                                                                                                                                                                                           | Description                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                                                          | [operations.DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetRequest](../../models/operations/downloadexemptioncertificateexemptionsexemptionidcertificatescertificateidgetrequest.md) | :heavy_check_mark:                                                                                                                                                                                                 | The request object to use for the request.                                                                                                                                                                         |
| `options`                                                                                                                                                                                                          | RequestOptions                                                                                                                                                                                                     | :heavy_minus_sign:                                                                                                                                                                                                 | Used to set various options for making HTTP requests.                                                                                                                                                              |
| `options.fetchOptions`                                                                                                                                                                                             | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                                            | :heavy_minus_sign:                                                                                                                                                                                                 | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.                                     |
| `options.retries`                                                                                                                                                                                                  | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                                      | :heavy_minus_sign:                                                                                                                                                                                                 | Enables retrying HTTP requests under certain failure conditions.                                                                                                                                                   |

### Response

**Promise\<[tenanted.ExemptionCertificateDownload](../../models/tenanted/exemptioncertificatedownload.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |