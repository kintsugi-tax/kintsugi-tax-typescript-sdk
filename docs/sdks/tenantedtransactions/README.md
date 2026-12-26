# Tenanted.Transactions

## Overview

### Available Operations

* [createTransactionTransactionsPost](#createtransactiontransactionspost) - Create a transaction
* [listTransactionsTransactionsGet](#listtransactionstransactionsget) - List transactions
* [archiveTransactionTransactionsArchivePost](#archivetransactiontransactionsarchivepost) - Archive a transaction
* [listTransactionsByFilingTransactionsFilingsFilingIdGet](#listtransactionsbyfilingtransactionsfilingsfilingidget) - List a filing's transactions
* [getTransactionTransactionsTransactionIdGet](#gettransactiontransactionstransactionidget) - Get a transaction by id
* [updateTransactionTransactionsTransactionIdPut](#updatetransactiontransactionstransactionidput) - Update a transaction
* [updateCreditNoteTransactionsTransactionIdPatch](#updatecreditnotetransactionstransactionidpatch) - Update a credit note
* [getRelatedTransactionsTransactionsTransactionIdRelatedGet](#getrelatedtransactionstransactionstransactionidrelatedget) - List related transactions
* [setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch](#settransactiontaxonlytransactionstransactionidtaxonlypatch) - Mark or unmark a transaction as tax-only

## createTransactionTransactionsPost

Create a transaction for the resolved organization. Accepted rather than created: tax is calculated asynchronously, so `totalTaxAmountCalculated` and the per-line `taxItems` populate shortly after this returns. `GET /transactions/{id}` can answer `404` for a short time after this returns. Once the transaction can be read, tax may still be calculating (`processingStatus` `QUEUED`); poll for the amounts rather than treating that first `404` as failure.

Set `type` to `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE` and send `originalTransactionId` to reverse a pending, committed, or partially refunded sale. The credit note inherits the original transaction's customer, addresses and source; send the line items to credit in `items`, each carrying the `externalId` of the original line. Reversing a transaction you do not own answers `404`, identical to a transaction that does not exist. Re-POSTing the same credit-note external id against the same parent returns the stored credit note (same as a successful create) rather than a conflict. The same external id against a different parent still conflicts. A credit note whose parent sale is locked by another request answers `503` with `Retry-After`; retry rather than treating it as a permanent failure.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="create_transaction_transactions_post" method="post" path="/transactions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.createTransactionTransactionsPost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionCreate: {
      externalId: "order-1001",
      date: new Date("2024-12-22T11:21:40.154Z"),
      originalTransactionId: "tran_12345",
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      addresses: [
        {
          publicAddressTypeEnum: "BILL_TO",
          countryCode: "US",
        },
      ],
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2026-03-12T16:10:04.531Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
        },
      ],
      source: "API",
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
import { tenantedTransactionsCreateTransactionTransactionsPost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsCreateTransactionTransactionsPost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsCreateTransactionTransactionsPost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionCreate: {
      externalId: "order-1001",
      date: new Date("2024-12-22T11:21:40.154Z"),
      originalTransactionId: "tran_12345",
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      addresses: [
        {
          publicAddressTypeEnum: "BILL_TO",
          countryCode: "US",
        },
      ],
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2026-03-12T16:10:04.531Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
        },
      ],
      source: "API",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsCreateTransactionTransactionsPost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateTransactionTransactionsPostRequest](../../models/operations/createtransactiontransactionspostrequest.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CreateTransactionTransactionsPostResponse](../../models/operations/createtransactiontransactionspostresponse.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| tenanted.ErrorEnvelope       | 503                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listTransactionsTransactionsGet

List transactions, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Archived and duplicate transactions are never returned. Filter with the query params (`countryCode`, `stateCode`, `dateFrom`, `collectedTax`, `includeRefunds`, `customerId`, and the existing list filters) and sort with `sort` / `order` (default `date` descending, so newest first). A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_transactions_transactions_get" method="get" path="/transactions" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.listTransactionsTransactionsGet({
    status: "COMMITTED,PENDING",
    refundStatus: "FULLY_REFUNDED,PARTIALLY_REFUNDED",
    source: "SHOPIFY,API",
    type: "SALE,CREDIT_NOTE",
    addressStatus: "VERIFIED,UNVERIFIED",
    country: "US,CA",
    state: "CA,NY",
    customerId: "cust_2mNpQr7Ls8f3k",
    exempt: "FULLY_EXEMPT,PARTIALLY_EXEMPT",
    processingStatus: "PROCESSED,QUEUED",
    countryCode: "US",
    stateCode: "CA",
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
import { tenantedTransactionsListTransactionsTransactionsGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsListTransactionsTransactionsGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsListTransactionsTransactionsGet(sdk, {
    status: "COMMITTED,PENDING",
    refundStatus: "FULLY_REFUNDED,PARTIALLY_REFUNDED",
    source: "SHOPIFY,API",
    type: "SALE,CREDIT_NOTE",
    addressStatus: "VERIFIED,UNVERIFIED",
    country: "US,CA",
    state: "CA,NY",
    customerId: "cust_2mNpQr7Ls8f3k",
    exempt: "FULLY_EXEMPT,PARTIALLY_EXEMPT",
    processingStatus: "PROCESSED,QUEUED",
    countryCode: "US",
    stateCode: "CA",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsListTransactionsTransactionsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListTransactionsTransactionsGetRequest](../../models/operations/listtransactionstransactionsgetrequest.md)                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.TransactionPage](../../models/tenanted/transactionpage.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## archiveTransactionTransactionsArchivePost

Archive a transaction for the resolved organization. One-way: an archived transaction is excluded from every read on this API and cannot be restored, and its sales stop counting toward nexus. Archiving a transaction you do not own answers `404`, identical to one that does not exist; a locked or already-filed transaction answers `409`.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="archive_transaction_transactions_archive_post" method="post" path="/transactions/archive" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.archiveTransactionTransactionsArchivePost({
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionArchiveRequest: {
      transactionId: "tran_12345",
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
import { tenantedTransactionsArchiveTransactionTransactionsArchivePost } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsArchiveTransactionTransactionsArchivePost.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsArchiveTransactionTransactionsArchivePost(sdk, {
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionArchiveRequest: {
      transactionId: "tran_12345",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsArchiveTransactionTransactionsArchivePost failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ArchiveTransactionTransactionsArchivePostRequest](../../models/operations/archivetransactiontransactionsarchivepostrequest.md)                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.TransactionArchiveResult](../../models/tenanted/transactionarchiveresult.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## listTransactionsByFilingTransactionsFilingsFilingIdGet

List the transactions assigned to a filing, keyset-paginated the same way as `GET /transactions`. Covers every organization your credential owns. A filing id you do not own, or that does not exist, reads as an empty page rather than `404`, matching an owned filing with no transactions.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="list_transactions_by_filing_transactions_filings__filing_id__get" method="get" path="/transactions/filings/{filing_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.listTransactionsByFilingTransactionsFilingsFilingIdGet({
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
import { tenantedTransactionsListTransactionsByFilingTransactionsFilingsFilingIdGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsListTransactionsByFilingTransactionsFilingsFilingIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsListTransactionsByFilingTransactionsFilingsFilingIdGet(sdk, {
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
    console.log("tenantedTransactionsListTransactionsByFilingTransactionsFilingsFilingIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListTransactionsByFilingTransactionsFilingsFilingIdGetRequest](../../models/operations/listtransactionsbyfilingtransactionsfilingsfilingidgetrequest.md)           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.TransactionPage](../../models/tenanted/transactionpage.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getTransactionTransactionsTransactionIdGet

Fetch a single transaction by id. Searched across every organization your credential owns, so no selector is needed for a known id.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_transaction_transactions__transaction_id__get" method="get" path="/transactions/{transaction_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.getTransactionTransactionsTransactionIdGet({
    transactionId: "<id>",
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
import { tenantedTransactionsGetTransactionTransactionsTransactionIdGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsGetTransactionTransactionsTransactionIdGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsGetTransactionTransactionsTransactionIdGet(sdk, {
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsGetTransactionTransactionsTransactionIdGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetTransactionTransactionsTransactionIdGetRequest](../../models/operations/gettransactiontransactionstransactionidgetrequest.md)                                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Transaction](../../models/tenanted/transaction.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## updateTransactionTransactionsTransactionIdPut

Replace a transaction's fields. The scalar fields (`date`, `totalAmount`, `description`, `currency`, `source`, `marketplace`) and the customer are overwritten with what you send. Line items are replaced: an item is matched to a stored one by `externalId`, a new `externalId` is added, and a stored line whose `externalId` you do not send is removed. Addresses are replaced per `type`: send a `SHIP_TO` to replace the ship-to, a `BILL_TO` to replace the bill-to; a type you omit is left as it was. The transaction's `type` is preserved and cannot be changed here.

Tax is recalculated asynchronously, so `totalTaxAmountCalculated` and the per-line `taxItems` repopulate shortly after this returns.

Updating a transaction you do not own answers `404`, identical to one that does not exist. A locked or already-filed transaction answers `409`.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="update_transaction_transactions__transaction_id__put" method="put" path="/transactions/{transaction_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.updateTransactionTransactionsTransactionIdPut({
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionUpdate: {
      externalId: "order-1001",
      date: new Date("2026-08-15T14:42:56.895Z"),
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      addresses: [
        {
          publicAddressTypeEnum: "BILL_FROM",
          countryCode: "US",
        },
      ],
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2024-08-17T22:51:53.949Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
        },
      ],
      source: "API",
      requiresExemption: {
        publicExemptionTypeEnum: "reverse_charge",
        jurisdictionUsePercent: "25.00",
        startDate: new RFCDate("2026-01-01"),
        endDate: new RFCDate("2026-12-31"),
        countryCode: "US",
        jurisdiction: "CA",
        fein: "12-3456789",
        salesTaxId: "ST-98765",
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
import { tenantedTransactionsUpdateTransactionTransactionsTransactionIdPut } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsUpdateTransactionTransactionsTransactionIdPut.js";
import { RFCDate } from "@kintsugi-tax/tax-platform-sdk/types";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsUpdateTransactionTransactionsTransactionIdPut(sdk, {
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionUpdate: {
      externalId: "order-1001",
      date: new Date("2026-08-15T14:42:56.895Z"),
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      addresses: [
        {
          publicAddressTypeEnum: "BILL_FROM",
          countryCode: "US",
        },
      ],
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2024-08-17T22:51:53.949Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
        },
      ],
      source: "API",
      requiresExemption: {
        publicExemptionTypeEnum: "reverse_charge",
        jurisdictionUsePercent: "25.00",
        startDate: new RFCDate("2026-01-01"),
        endDate: new RFCDate("2026-12-31"),
        countryCode: "US",
        jurisdiction: "CA",
        fein: "12-3456789",
        salesTaxId: "ST-98765",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsUpdateTransactionTransactionsTransactionIdPut failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateTransactionTransactionsTransactionIdPutRequest](../../models/operations/updatetransactiontransactionstransactionidputrequest.md)                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Transaction](../../models/tenanted/transaction.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## updateCreditNoteTransactionsTransactionIdPatch

Update an existing credit note (a transaction whose `type` is `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE`). A true partial update: every field (`externalId`, `date`, `totalAmount`, `currency`, `description`, `marketplace`, `status` and `items`) is optional, and one you omit keeps the credit note's current stored value rather than being reset to a default. `null` is not accepted on any field and answers `422`. A sent `items` list replaces every stored line: a stored line you leave out is removed, and a line you send is written as sent. An empty `items` list answers `400`; a credit note needs at least one line. Send `status` as `CANCELLED` to reverse the credit note without deleting it; omitted, it stays whatever it already is (it does NOT default to `COMMITTED`). Calling this on a transaction that is not a credit note answers `400`; on one already `CANCELLED` also answers `400`. A locked or already-filed credit note answers `409`. Updating a credit note you do not own answers `404`, identical to one that does not exist. A parent sale locked by another request answers `503` with `Retry-After`. `PUT /transactions/{transactionId}` amends an ordinary transaction; it does not accept a credit note.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="update_credit_note_transactions__transaction_id__patch" method="patch" path="/transactions/{transaction_id}" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.updateCreditNoteTransactionsTransactionIdPatch({
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionCreditNoteUpdate: {
      externalId: "cn-1",
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2026-11-26T08:13:27.588Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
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
import { tenantedTransactionsUpdateCreditNoteTransactionsTransactionIdPatch } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsUpdateCreditNoteTransactionsTransactionIdPatch.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsUpdateCreditNoteTransactionsTransactionIdPatch(sdk, {
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionCreditNoteUpdate: {
      externalId: "cn-1",
      publicCurrencyEnum: "USD",
      totalAmount: "10.00",
      items: [
        {
          externalProductId: "SKU-ABC",
          date: new Date("2026-11-26T08:13:27.588Z"),
          quantity: "3",
          amount: "10.00",
          taxAmountImported: "10.00",
          taxableAmount: "10.00",
        },
      ],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsUpdateCreditNoteTransactionsTransactionIdPatch failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateCreditNoteTransactionsTransactionIdPatchRequest](../../models/operations/updatecreditnotetransactionstransactionidpatchrequest.md)                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.UpdateCreditNoteTransactionsTransactionIdPatchResponse](../../models/operations/updatecreditnotetransactionstransactionidpatchresponse.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| tenanted.ErrorEnvelope       | 503                          | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## getRelatedTransactionsTransactionsTransactionIdRelatedGet

List the transactions related to one: the credit notes that reverse a sale, or the original sale a credit note reverses. Searched across every organization your credential owns, so no selector is needed for a known id. A transaction you do not own answers `404`, identical to one that does not exist.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="get_related_transactions_transactions__transaction_id__related_get" method="get" path="/transactions/{transaction_id}/related" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.getRelatedTransactionsTransactionsTransactionIdRelatedGet({
    transactionId: "<id>",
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
import { tenantedTransactionsGetRelatedTransactionsTransactionsTransactionIdRelatedGet } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsGetRelatedTransactionsTransactionsTransactionIdRelatedGet.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsGetRelatedTransactionsTransactionsTransactionIdRelatedGet(sdk, {
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsGetRelatedTransactionsTransactionsTransactionIdRelatedGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetRelatedTransactionsTransactionsTransactionIdRelatedGetRequest](../../models/operations/getrelatedtransactionstransactionstransactionidrelatedgetrequest.md)     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.RelatedTransactions](../../models/tenanted/relatedtransactions.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |

## setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch

Reclassify a transaction as tax-only, or restore it. Set `taxOnly` to `true` to mark it: a `SALE` becomes `TAX_COLLECTION` and a credit note becomes `TAX_REFUND`. Set it to `false` to unmark: a `TAX_COLLECTION` restores to `SALE`, and a `TAX_REFUND` re-derives `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE` from the amounts. Only `type` changes; every amount is preserved. Marking a type that is already tax-only, or unmarking one that is not, is a no-op that returns the transaction unchanged. A type this cannot apply to, or a locked or already-filed transaction, answers `409`. Updating a transaction you do not own answers `404`, identical to one that does not exist.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="set_transaction_tax_only_transactions__transaction_id__tax_only_patch" method="patch" path="/transactions/{transaction_id}/tax-only" example="default" -->
```typescript
import { SDK } from "@kintsugi-tax/tax-platform-sdk";

const sdk = new SDK({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const result = await sdk.tenanted.transactions.setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch({
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionTaxOnlyUpdate: {
      taxOnly: true,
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
import { tenantedTransactionsSetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch } from "@kintsugi-tax/tax-platform-sdk/funcs/tenantedTransactionsSetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch.js";

// Use `SDKCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const sdk = new SDKCore({
  security: {
    tenantedAPIKeyHeader: "<YOUR_API_KEY_HERE>",
  },
});

async function run() {
  const res = await tenantedTransactionsSetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch(sdk, {
    transactionId: "<id>",
    organizationId: "orgn_12345",
    connectionId: "conn_12345",
    entityId: "realm_12345",
    entitySource: "QUICKBOOKS",
    transactionTaxOnlyUpdate: {
      taxOnly: true,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("tenantedTransactionsSetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchRequest](../../models/operations/settransactiontaxonlytransactionstransactionidtaxonlypatchrequest.md)   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[tenanted.Transaction](../../models/tenanted/transaction.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| tenanted.ErrorEnvelope       | 400, 401, 403, 404, 409, 422 | application/json             |
| errors.SDKDefaultError       | 4XX, 5XX                     | \*/\*                        |