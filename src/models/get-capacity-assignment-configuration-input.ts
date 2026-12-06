import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCapacityAssignmentConfigurationInput = {
  /** The name of the capacity reservation to retrieve the capacity assignment configuration for. */
  capacityReservationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityAssignmentConfigurationInputSchema: Schema<GetCapacityAssignmentConfigurationInput> =
  s.object<GetCapacityAssignmentConfigurationInput>(
    {
      capacityReservationName: s.string(),
      _keysMap: {
        capacityReservationName: "CapacityReservationName",
      },
    },
    { additionalProperties: s.json() },
  );
