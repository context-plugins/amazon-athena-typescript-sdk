import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonAthenaWorkGroupsApiSchema,
  type StateAmazonAthenaWorkGroupsApi,
} from "./state-amazon-athena-work-groups-api.js";
import { workGroupConfigurationSchema, type WorkGroupConfiguration } from "./work-group-configuration.js";

export type WorkGroup = {
  /** The workgroup name. */
  name: string;
  /** The state of the workgroup: ENABLED or DISABLED. */
  state?: StateAmazonAthenaWorkGroupsApi;
  configuration?: WorkGroupConfiguration;
  /** The workgroup description. */
  description?: string;
  /** The date and time the workgroup was created. */
  creationTime?: Date;
  /** The ARN of the IAM Identity Center enabled application associated with the workgroup. */
  identityCenterApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workGroupSchema: Schema<WorkGroup> = s.object<WorkGroup>(
  {
    name: s.string(),
    state: s.optional(s.lazy(() => stateAmazonAthenaWorkGroupsApiSchema)),
    configuration: s.optional(s.lazy(() => workGroupConfigurationSchema)),
    description: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    identityCenterApplicationArn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      state: "State",
      configuration: "Configuration",
      description: "Description",
      creationTime: "CreationTime",
      identityCenterApplicationArn: "IdentityCenterApplicationArn",
    },
  },
  { additionalProperties: s.json() },
);
