# ResponseGetTransactionsByCustomerIdV1CustomersCustomerIdTransactionsGet

Successful Response


## Supported Types

### `v1.TransactionRead[]`

```typescript
const value: v1.TransactionRead[] = [
  {
    organizationId: "<id>",
    externalId: "<id>",
    date: "2024-04-06",
    id: "<id>",
    addresses: [],
    transactionItems: [
      {
        organizationId: "<id>",
        date: "2024-05-28",
        externalProductId: "<id>",
        id: "<id>",
        taxItems: [
          {
            rate: "<value>",
            amount: "769.72",
            name: "<value>",
          },
        ],
      },
    ],
    transactionTypeEnum: "PARTIAL_CREDIT_NOTE",
  },
];
```

### `v1.PageTransactionRead`

```typescript
const value: v1.PageTransactionRead = {
  items: [
    {
      organizationId: "<id>",
      externalId: "<id>",
      date: "2024-06-21",
      id: "<id>",
      addresses: [],
      transactionItems: [],
      transactionTypeEnum: "TAX_COLLECTION",
    },
  ],
  total: 467045,
  page: 592293,
  size: 693910,
  pages: 314435,
};
```

