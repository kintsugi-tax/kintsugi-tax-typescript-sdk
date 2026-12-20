# FilingArtifacts

The `expand=artifacts` bucket: a filing's artifacts resolved by slot.

The attachments API lists a filing's raw attachments but cannot say which is the return
vs the payment; this surfaces that slot resolution. Download each `id` through the
attachments API.

## Example Usage

```typescript
import { FilingArtifacts } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: FilingArtifacts = {};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `returnArtifact`                                                                                                         | [tenanted.FilingArtifactRef](../../models/tenanted/filingartifactref.md)                                                 | :heavy_minus_sign:                                                                                                       | The filed return document, or null when none is attached.                                                                |
| `paymentArtifact`                                                                                                        | [tenanted.FilingArtifactRef](../../models/tenanted/filingartifactref.md)                                                 | :heavy_minus_sign:                                                                                                       | The payment confirmation document, or null when none is attached.                                                        |
| `additionalArtifacts`                                                                                                    | [tenanted.FilingArtifactRef](../../models/tenanted/filingartifactref.md)[]                                               | :heavy_minus_sign:                                                                                                       | Every other file on the filing beyond the return and payment slots, including supporting documents the partner uploaded. |