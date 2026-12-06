import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { workGroupConfigurationSchema, type WorkGroupConfiguration } from "./work-group-configuration.js";

export type CreateWorkGroupInput = {
  /** The workgroup name. */
  name: string;
  configuration?: WorkGroupConfiguration;
  /** The workgroup description. */
  description?: string;
  /** A list of comma separated tags to add to the workgroup that is created. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkGroupInputSchema: Schema<CreateWorkGroupInput> = s.object<CreateWorkGroupInput>(
  {
    name: s.string(),
    configuration: s.optional(s.lazy(() => workGroupConfigurationSchema)),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      configuration: "Configuration",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
