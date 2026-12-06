import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityAssignment = {
  /** The list of workgroup names for the capacity assignment. */
  workGroupNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityAssignmentSchema: Schema<CapacityAssignment> = s.object<CapacityAssignment>(
  {
    workGroupNames: s.optional(s.array(s.string())),
    _keysMap: {
      workGroupNames: "WorkGroupNames",
    },
  },
  { additionalProperties: s.json() },
);
