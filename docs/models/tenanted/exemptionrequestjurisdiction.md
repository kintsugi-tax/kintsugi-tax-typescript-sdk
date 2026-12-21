# ExemptionRequestJurisdiction

One requested state and its derived, per-jurisdiction progress.

## Example Usage

```typescript
import { ExemptionRequestJurisdiction } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionRequestJurisdiction = {
  state: "CA",
  publicJurisdictionChipStateEnum: "PENDING_NO_SUBMISSION",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          | Example                                                                                              |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `state`                                                                                              | *string*                                                                                             | :heavy_check_mark:                                                                                   | Two-letter US state code the certificate is requested for.                                           | CA                                                                                                   |
| `publicJurisdictionChipStateEnum`                                                                    | [tenanted.PublicJurisdictionChipStateEnum](../../models/tenanted/publicjurisdictionchipstateenum.md) | :heavy_check_mark:                                                                                   | Per-jurisdiction progress of an exemption request, derived on read.                                  |                                                                                                      |