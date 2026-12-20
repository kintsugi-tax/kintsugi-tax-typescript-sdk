# BackFilingTerms

Current back-filing terms shown before a BACK_FILING approval.

## Example Usage

```typescript
import { BackFilingTerms } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: BackFilingTerms = {
  id: "<id>",
  version: 734210,
  timeline: "<value>",
  penaltiesAndInterest: "<value>",
  whatYouAreApproving: "<value>",
  fees: "<value>",
  helpArticleLabel: "<value>",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `id`                                               | *string*                                           | :heavy_check_mark:                                 | Identifier of the current terms version.           |
| `version`                                          | *number*                                           | :heavy_check_mark:                                 | Monotonic version number of the terms.             |
| `timeline`                                         | *string*                                           | :heavy_check_mark:                                 | Timeline copy shown to the customer.               |
| `penaltiesAndInterest`                             | *string*                                           | :heavy_check_mark:                                 | Penalties-and-interest copy shown to the customer. |
| `whatYouAreApproving`                              | *string*                                           | :heavy_check_mark:                                 | Summary of what approving the terms commits to.    |
| `fees`                                             | *string*                                           | :heavy_check_mark:                                 | Fees copy shown to the customer.                   |
| `helpArticleUrl`                                   | *string*                                           | :heavy_minus_sign:                                 | Link to the help article, if any.                  |
| `helpArticleLabel`                                 | *string*                                           | :heavy_check_mark:                                 | Label for the help-article link.                   |