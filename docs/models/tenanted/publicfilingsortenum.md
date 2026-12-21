# PublicFilingSortEnum

Sort keys for ``GET /filings``.

A single primary sort key plus the ``id`` tiebreak (Decision 5). None of these is
index-backed, so a sorted variant sorts the whole matching set; the default (no
``sort``) is the id-ordered keyset walk.

## Example Usage

```typescript
import { PublicFilingSortEnum } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PublicFilingSortEnum = "endDate";
```

## Values

```typescript
"status" | "countryCode" | "stateCode" | "startDate" | "endDate" | "dateFiled" | "amount" | "totalTaxLiability"
```