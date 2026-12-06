import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityAssignmentConfigurationSchema,
  type CapacityAssignmentConfiguration,
} from "./capacity-assignment-configuration.js";

export type GetCapacityAssignmentConfigurationOutput = {
  capacityAssignmentConfiguration: CapacityAssignmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityAssignmentConfigurationOutputSchema: Schema<GetCapacityAssignmentConfigurationOutput> =
  s.object<GetCapacityAssignmentConfigurationOutput>(
    {
      capacityAssignmentConfiguration: capacityAssignmentConfigurationSchema,
      _keysMap: {
        capacityAssignmentConfiguration: "CapacityAssignmentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
