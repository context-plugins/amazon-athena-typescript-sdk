import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The workgroup state that will be updated for the given workgroup. */
export const StateUpdateWorkGroupInput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateUpdateWorkGroupInput =
  | (typeof StateUpdateWorkGroupInput)[keyof typeof StateUpdateWorkGroupInput]
  | (string & {});

export const stateUpdateWorkGroupInputSchema: EnumSchema<StateUpdateWorkGroupInput> =
  s.enumOf<StateUpdateWorkGroupInput>(StateUpdateWorkGroupInput);
