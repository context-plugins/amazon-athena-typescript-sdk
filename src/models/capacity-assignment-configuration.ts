import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityAssignmentSchema, type CapacityAssignment } from "./capacity-assignment.js";

export type CapacityAssignmentConfiguration = {
  /** The name of the reservation that the capacity assignment configuration is for. */
  capacityReservationName?: string;
  /** The list of assignments that make up the capacity assignment configuration. */
  capacityAssignments?: CapacityAssignment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityAssignmentConfigurationSchema: Schema<CapacityAssignmentConfiguration> =
  s.object<CapacityAssignmentConfiguration>(
    {
      capacityReservationName: s.optional(s.string()),
      capacityAssignments: s.optional(s.array(s.lazy(() => capacityAssignmentSchema))),
      _keysMap: {
        capacityReservationName: "CapacityReservationName",
        capacityAssignments: "CapacityAssignments",
      },
    },
    { additionalProperties: s.json() },
  );
