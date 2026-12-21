# Tenanted.TaxEstimations

## Overview

### Available Operations

* [createTaxEstimateTaxEstimationsPost](#createtaxestimatetaxestimationspost) - Estimate tax on a transaction

## createTaxEstimateTaxEstimationsPost

Estimate the tax due on a transaction without recording it. Nothing is stored and the estimate is not retrievable afterwards, so send the same request again to price it again.

The estimate is computed for exactly one organization: send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector, which a credential owning more than one organization must do.

Each line names either an `externalProductId` you have already created or a `productCategory` and `productSubcategory` pair, which is priced without creating a product. An `externalProductId` is unique only within a connection, so when the same id exists in more than one of your connections, send a `Connection-Id` to price against that connection's product; without one an ambiguous id returns 400. Addresses are validated as part of the estimate: an address that cannot be validated returns 400, one in a country Kintsugi does not cover returns 422, and an address-validation outage returns 503.

Tax is only due where an active registration covers the destination, so `hasActiveRegistration` false comes back with every amount at zero. Set `simulateActiveRegistration` to see what the transaction would be taxed at if you were registered there.

### Example Usage: categoryPair

<!-- UsageSnippet language="typescript" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="categoryPair" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.taxEstimations.createTaxEstimateTaxEstimationsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_TO",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [
        {
          externalId: "item-1",
          productCategory: "Physical",
          productSubcategory: "General Clothing",
          quantity: "2",
          amount: "100.00",
        },
      ],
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
import { tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_TO",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [
        {
          externalId: "item-1",
          productCategory: "Physical",
          productSubcategory: "General Clothing",
          quantity: "2",
          amount: "100.00",
        },
      ],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost failed:", res.error);
  }
}

run();
```
### Example Usage: default

<!-- UsageSnippet language="typescript" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.taxEstimations.createTaxEstimateTaxEstimationsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      customer: {
        externalId: "cust-1001",
        countryCode: "US",
      },
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_FROM",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [],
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
import { tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      customer: {
        externalId: "cust-1001",
        countryCode: "US",
      },
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_FROM",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost failed:", res.error);
  }
}

run();
```
### Example Usage: existingProduct

<!-- UsageSnippet language="typescript" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="existingProduct" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.taxEstimations.createTaxEstimateTaxEstimationsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_TO",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [
        {
          externalId: "item-1",
          externalProductId: "sku-1001",
          quantity: "2",
          amount: "100.00",
        },
      ],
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
import { tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    taxEstimateCreate: {
      externalId: "txn-1001",
      date: new Date("2026-07-28T12:00:00Z"),
      currency: "USD",
      addresses: [
        {
          publicEstimateAddressTypeEnum: "SHIP_TO",
          city: "Austin",
          state: "TX",
          postalCode: "78701",
          countryCode: "US",
        },
      ],
      transactionItems: [
        {
          externalId: "item-1",
          externalProductId: "sku-1001",
          quantity: "2",
          amount: "100.00",
        },
      ],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTaxEstimationsCreateTaxEstimateTaxEstimationsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateTaxEstimateTaxEstimationsPostRequest](../../models/operations/createtaxestimatetaxestimationspostrequest.md)                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.TaxEstimate](../../models/tenanted/taxestimate.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| tenanted.ErrorEnvelope       | 503                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |