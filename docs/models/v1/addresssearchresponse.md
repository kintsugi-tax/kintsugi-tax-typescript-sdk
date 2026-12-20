# AddressSearchResponse

## Example Usage

```typescript
import { AddressSearchResponse } from "@kintsugi-tax/tax-platform-sdk/models/v1";

let value: AddressSearchResponse = {
  addressSubmittedResponse: {},
  addressResponseData: {},
  verificationStatus: "<value>",
  enrichFields: [],
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `addressSubmittedResponse`                                                              | [v1.AddressSubmittedResponse](../../models/v1/addresssubmittedresponse.md)              | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `addressResponseData`                                                                   | [v1.AddressResponseData](../../models/v1/addressresponsedata.md)                        | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `verificationStatus`                                                                    | *string*                                                                                | :heavy_check_mark:                                                                      | Indicates if the address was VERIFIED, PARTIALLY_VERIFIED, INVALID, UNVERIFIABLE, BLANK |
| `enrichFields`                                                                          | *string*[]                                                                              | :heavy_check_mark:                                                                      | List of additional fields added to enrich the address                                   |