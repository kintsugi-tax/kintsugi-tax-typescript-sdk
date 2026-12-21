# SSTRegistrationCreatePayload

## Example Usage

```typescript
import { SSTRegistrationCreatePayload } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: SSTRegistrationCreatePayload = {};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `registrationImportType`                                           | *"SST"*                                                            | :heavy_minus_sign:                                                 | Specifies this is an SST registration import.                      |
| `passwordPlainText`                                                | *string*                                                           | :heavy_minus_sign:                                                 | The plaintext password for accessing the tax registration account. |
| `passwordMetadataPlainText`                                        | *string*                                                           | :heavy_minus_sign:                                                 | Metadata related to the password.                                  |
| `username`                                                         | *string*                                                           | :heavy_minus_sign:                                                 | Username for accessing the tax registration account.               |
| `requestId`                                                        | *string*                                                           | :heavy_minus_sign:                                                 | Optional client-minted id for this confirm attempt.                |