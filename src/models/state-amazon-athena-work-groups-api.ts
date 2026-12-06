import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the workgroup: ENABLED or DISABLED. */
export const StateAmazonAthenaWorkGroupsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAmazonAthenaWorkGroupsApi =
  | (typeof StateAmazonAthenaWorkGroupsApi)[keyof typeof StateAmazonAthenaWorkGroupsApi]
  | (string & {});

export const stateAmazonAthenaWorkGroupsApiSchema: EnumSchema<StateAmazonAthenaWorkGroupsApi> =
  s.enumOf<StateAmazonAthenaWorkGroupsApi>(StateAmazonAthenaWorkGroupsApi);
