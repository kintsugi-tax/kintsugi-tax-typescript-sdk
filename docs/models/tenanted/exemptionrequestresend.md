# ExemptionRequestResend

The optional body to resend an exemption request's upload link.

## Example Usage

```typescript
import { ExemptionRequestResend } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ExemptionRequestResend = {
  notesForCustomer: "Reminder: please upload your resale certificate.",
};
```

## Fields

| Field                                                                                                                                                                                            | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      | Example                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `notesForCustomer`                                                                                                                                                                               | *string*                                                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                                               | Optional note to include in the resend email. When present it replaces the request's stored note (send `null` to clear it); omit the field entirely to reuse the note from the original request. | Reminder: please upload your resale certificate.                                                                                                                                                 |