# BackFilingRequestOptions

Eligible registrations + periods for a customer back-filing request.

## Example Usage

```typescript
import { BackFilingRequestOptions } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: BackFilingRequestOptions = {
  helpArticleLabel: "<value>",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `registrations`                                                                                                | [tenanted.BackFilingRequestRegistrationOption](../../models/tenanted/backfilingrequestregistrationoption.md)[] | :heavy_minus_sign:                                                                                             | Registrations with open back-filing periods across the scope.                                                  |
| `helpArticleUrl`                                                                                               | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | Link to the back-filing help article, if any.                                                                  |
| `helpArticleLabel`                                                                                             | *string*                                                                                                       | :heavy_check_mark:                                                                                             | Label for the help-article link.                                                                               |