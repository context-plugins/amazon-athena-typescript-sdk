import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityAssignmentSchema, type CapacityAssignment } from "./capacity-assignment.js";

export type PutCapacityAssignmentConfigurationInput = {
  /** The name of the capacity reservation to put a capacity assignment configuration for. */
  capacityReservationName: string;
  /** The list of assignments for the capacity assignment configuration. */
  capacityAssignments: CapacityAssignment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putCapacityAssignmentConfigurationInputSchema: Schema<PutCapacityAssignmentConfigurationInput> =
  s.object<PutCapacityAssignmentConfigurationInput>(
    {
      capacityReservationName: s.string(),
      capacityAssignments: s.array(s.lazy(() => capacityAssignmentSchema)),
      _keysMap: {
        capacityReservationName: "CapacityReservationName",
        capacityAssignments: "CapacityAssignments",
      },
    },
    { additionalProperties: s.json() },
  );
