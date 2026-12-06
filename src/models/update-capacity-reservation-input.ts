import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCapacityReservationInput = {
  /** The new number of requested data processing units. */
  targetDpus: number;
  /** The name of the capacity reservation. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityReservationInputSchema: Schema<UpdateCapacityReservationInput> =
  s.object<UpdateCapacityReservationInput>(
    {
      targetDpus: s.int(),
      name: s.string(),
      _keysMap: {
        targetDpus: "TargetDpus",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
