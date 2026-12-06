import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";
import { stateWorkGroupSummarySchema, type StateWorkGroupSummary } from "./state-work-group-summary.js";

export type WorkGroupSummary = {
  /** The name of the workgroup. */
  name?: string;
  /** The state of the workgroup. */
  state?: StateWorkGroupSummary;
  /** The workgroup description. */
  description?: string;
  /** The workgroup creation date and time. */
  creationTime?: Date;
  engineVersion?: EngineVersion;
  /** The ARN of the IAM Identity Center enabled application associated with the workgroup. */
  identityCenterApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workGroupSummarySchema: Schema<WorkGroupSummary> = s.object<WorkGroupSummary>(
  {
    name: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateWorkGroupSummarySchema)),
    description: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    engineVersion: s.optional(s.lazy(() => engineVersionSchema)),
    identityCenterApplicationArn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      state: "State",
      description: "Description",
      creationTime: "CreationTime",
      engineVersion: "EngineVersion",
      identityCenterApplicationArn: "IdentityCenterApplicationArn",
    },
  },
  { additionalProperties: s.json() },
);
