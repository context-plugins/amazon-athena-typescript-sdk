import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelCapacityReservationInput = {
  /** The name of the capacity reservation to cancel. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelCapacityReservationInputSchema: Schema<CancelCapacityReservationInput> =
  s.object<CancelCapacityReservationInput>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
