import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the workgroup. */
export const StateWorkGroupSummary = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateWorkGroupSummary =
  | (typeof StateWorkGroupSummary)[keyof typeof StateWorkGroupSummary]
  | (string & {});

export const stateWorkGroupSummarySchema: EnumSchema<StateWorkGroupSummary> =
  s.enumOf<StateWorkGroupSummary>(StateWorkGroupSummary);
