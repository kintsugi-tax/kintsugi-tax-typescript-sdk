# SstRegistrationCreate

A Streamlined Sales Tax registration covering the member states.

## Example Usage

```typescript
import { SstRegistrationCreate } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: SstRegistrationCreate = {
  registrationImportType: "SST",
  username: "Eleanore.Hartmann",
  password: "SWzuMgpl5rJ5OwS",
};
```

## Fields

| Field                                                                                                                   | Type                                                                                                                    | Required                                                                                                                | Description                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `registrationImportType`                                                                                                | *"SST"*                                                                                                                 | :heavy_check_mark:                                                                                                      | Discriminates this from a direct or EU OSS registration.                                                                |
| `username`                                                                                                              | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Username for the Streamlined Sales Tax account. Write-only: no endpoint returns it.                                     |
| `password`                                                                                                              | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Password for the Streamlined Sales Tax account. Stored encrypted. Write-only: no endpoint returns it.                   |
| `requestId`                                                                                                             | *string*                                                                                                                | :heavy_minus_sign:                                                                                                      | Optional client-minted id for this confirm attempt. When present, duplicate submits of the same gesture can be grouped. |