import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateUpdateWorkGroupInputSchema,
  type StateUpdateWorkGroupInput,
} from "./state-update-work-group-input.js";
import {
  workGroupConfigurationUpdatesSchema,
  type WorkGroupConfigurationUpdates,
} from "./work-group-configuration-updates.js";

export type UpdateWorkGroupInput = {
  /** The specified workgroup that will be updated. */
  workGroup: string;
  /** The workgroup description. */
  description?: string;
  configurationUpdates?: WorkGroupConfigurationUpdates;
  /** The workgroup state that will be updated for the given workgroup. */
  state?: StateUpdateWorkGroupInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkGroupInputSchema: Schema<UpdateWorkGroupInput> = s.object<UpdateWorkGroupInput>(
  {
    workGroup: s.string(),
    description: s.optional(s.string()),
    configurationUpdates: s.optional(s.lazy(() => workGroupConfigurationUpdatesSchema)),
    state: s.optional(s.lazy(() => stateUpdateWorkGroupInputSchema)),
    _keysMap: {
      workGroup: "WorkGroup",
      description: "Description",
      configurationUpdates: "ConfigurationUpdates",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
