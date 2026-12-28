# JurisdictionFormMetadata

UI metadata for rendering one jurisdiction's registration form.

## Example Usage

```typescript
import { JurisdictionFormMetadata } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: JurisdictionFormMetadata = {
  title: "<value>",
  sstBannerEnabled: false,
  securityQuestionsEnabled: true,
  securityQuestionsMax: 242378,
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `title`                                                                                                | *string*                                                                                               | :heavy_check_mark:                                                                                     | Heading to show above the form.                                                                        |
| `portalWebsiteUrl`                                                                                     | *string*                                                                                               | :heavy_minus_sign:                                                                                     | Tax authority portal this jurisdiction's credentials sign in to. `null` when none is recorded.         |
| `portalWebsiteLabel`                                                                                   | *string*                                                                                               | :heavy_minus_sign:                                                                                     | Display label for `portalWebsiteUrl`. `null` when none is recorded.                                    |
| `helpArticles`                                                                                         | [tenanted.HelpArticle](../../models/tenanted/helparticle.md)[]                                         | :heavy_minus_sign:                                                                                     | Help-center links to guide the user through this jurisdiction.                                         |
| `sstBannerEnabled`                                                                                     | *boolean*                                                                                              | :heavy_check_mark:                                                                                     | Whether the form should show the Streamlined Sales Tax banner for this jurisdiction.                   |
| `filingFrequencies`                                                                                    | *string*[]                                                                                             | :heavy_minus_sign:                                                                                     | Filing frequencies the jurisdiction allows for a sales tax account. A use tax account can allow fewer. |
| `securityQuestionsEnabled`                                                                             | *boolean*                                                                                              | :heavy_check_mark:                                                                                     | Whether the form collects security questions for this jurisdiction.                                    |
| `securityQuestionsMax`                                                                                 | *number*                                                                                               | :heavy_check_mark:                                                                                     | Maximum number of security questions the form collects.                                                |