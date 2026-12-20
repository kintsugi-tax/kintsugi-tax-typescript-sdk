# ErrorEnvelope

The body returned with every error response.

## Example Usage

```typescript
import { ErrorEnvelope } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

// No examples available for this model
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `errorCode`                                                                                    | [tenanted.ErrorCode](../../models/tenanted/errorcode.md)                                       | :heavy_check_mark:                                                                             | Machine-readable ``code`` returned in every error response.                                    |                                                                                                |
| `message`                                                                                      | *string*                                                                                       | :heavy_check_mark:                                                                             | Human-readable description of the failure. Do not parse it.                                    | The requested resource was not found.                                                          |
| `requestId`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | Identifier for this request. Quote it when you report a failure so it can be traced.           | req_8f3k2mNpQr7Ls                                                                              |
| `errors`                                                                                       | [tenanted.FieldError](../../models/tenanted/fielderror.md)[]                                   | :heavy_check_mark:                                                                             | One entry per request field that failed validation. Empty when the failure is not field-level. |                                                                                                |