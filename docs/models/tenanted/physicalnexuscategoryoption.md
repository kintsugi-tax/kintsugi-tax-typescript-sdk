# PhysicalNexusCategoryOption

One physical presence category a jurisdiction accepts.

## Example Usage

```typescript
import { PhysicalNexusCategoryOption } from "@kintsugi-tax/tax-platform-sdk/models/tenanted";

let value: PhysicalNexusCategoryOption = {
  publicPhysicalNexusCategoryEnum: "TRADE_SHOW_PRESENCE",
  title: "Telecommuting Or Remote Employee",
  description: "doubtfully pick oval equal ha left unlike safely",
  example: "<value>",
  isCategoryAssigned: true,
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          | Example                                                                                              |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `publicPhysicalNexusCategoryEnum`                                                                    | [tenanted.PublicPhysicalNexusCategoryEnum](../../models/tenanted/publicphysicalnexuscategoryenum.md) | :heavy_check_mark:                                                                                   | Kind of physical presence a physical nexus row records. Ignore unrecognized values.                  |                                                                                                      |
| `title`                                                                                              | *string*                                                                                             | :heavy_check_mark:                                                                                   | Display label for this category. Empty if none is defined.                                           | Telecommuting Or Remote Employee                                                                     |
| `description`                                                                                        | *string*                                                                                             | :heavy_check_mark:                                                                                   | What this category covers. Empty if no description is defined.                                       |                                                                                                      |
| `example`                                                                                            | *string*                                                                                             | :heavy_check_mark:                                                                                   | Worked example of a presence in this category. Empty if none is defined.                             |                                                                                                      |
| `isCategoryAssigned`                                                                                 | *boolean*                                                                                            | :heavy_check_mark:                                                                                   | Whether the resolved organization already records this category in the requested jurisdiction.       |                                                                                                      |