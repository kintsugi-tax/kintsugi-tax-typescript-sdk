# BulkApproveResult

The outcome of a bulk-approve request.

## Example Usage

```typescript
import { BulkApproveResult } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: BulkApproveResult = {
  approvedCount: 2,
  skippedCount: 1,
};
```

## Fields

| Field                                                                                                                                                         | Type                                                                                                                                                          | Required                                                                                                                                                      | Description                                                                                                                                                   | Example                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `approvedCount`                                                                                                                                               | *number*                                                                                                                                                      | :heavy_check_mark:                                                                                                                                            | Number of products moved to APPROVED by this request.                                                                                                         | 2                                                                                                                                                             |
| `skippedCount`                                                                                                                                                | *number*                                                                                                                                                      | :heavy_check_mark:                                                                                                                                            | Number of requested products left unchanged because they were not partially-approved, not found, or outside your access. Always 0 for a filter-based request. | 1                                                                                                                                                             |