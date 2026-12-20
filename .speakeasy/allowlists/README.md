# Vendored SDK surface allowlists

`developer-docs` is authoritative. These files are copies used by CI so this
SDK repo can check generated `output.yaml` without depending on a sibling
checkout.

| Vendored file | Authoritative source |
| --- | --- |
| `customer-endpoints.json` | `developer-docs/openapi/customer-endpoints.json` |
| `tenanted-endpoints.json` | `developer-docs/openapi/tenanted-endpoints.json` |
| `partner-surface.mjs` | `developer-docs/lib/partner-surface.mjs` |

Refresh the copies when the docs gate moves. Do not treat this directory as a
hand-maintained SDK allowlist.
