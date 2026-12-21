# ErrorCode

Machine-readable ``code`` returned in every error response.

## Example Usage

```typescript
import { ErrorCode } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: ErrorCode = "stale_cursor";
```

## Values

```typescript
"invalid_request" | "invalid_api_version" | "unsupported_api_version" | "unauthorized" | "forbidden" | "plan_upgrade_required" | "partner_billing_setup_required" | "not_found" | "method_not_allowed" | "conflict" | "recalculation_in_progress" | "already_connected" | "connection_has_filed_history" | "gone" | "payload_too_large" | "rate_limited" | "service_unavailable" | "error" | "missing_target_selector" | "conflicting_target_selectors" | "missing_portfolio_selector" | "stale_cursor" | "unsupported_jurisdiction" | "stripe_reusable_connection_not_found" | "entity_resolution_ambiguous" | "multiple_portfolio_memberships" | "multiple_organization_memberships" | "multiple_credentials" | "TEST_PARTNER_INACTIVE" | "white_label_host_mismatch" | "white_label_host_not_found" | "bank_mandate_required" | "bank_mandate_copy_mismatch" | "bank_mandate_not_required" | "bank_mandate_sign_in_required"
```