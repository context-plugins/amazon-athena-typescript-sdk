import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityReservationSchema, type CapacityReservation } from "./capacity-reservation.js";

export type GetCapacityReservationOutput = {
  capacityReservation: CapacityReservation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityReservationOutputSchema: Schema<GetCapacityReservationOutput> =
  s.object<GetCapacityReservationOutput>(
    {
      capacityReservation: capacityReservationSchema,
      _keysMap: {
        capacityReservation: "CapacityReservation",
      },
    },
    { additionalProperties: s.json() },
  );
