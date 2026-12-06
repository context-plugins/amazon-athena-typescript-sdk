import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCapacityReservation = {
  AmazonAthenaUpdateCapacityReservation: "AmazonAthena.UpdateCapacityReservation",
} as const;
export type XAmzTargetUpdateCapacityReservation =
  | (typeof XAmzTargetUpdateCapacityReservation)[keyof typeof XAmzTargetUpdateCapacityReservation]
  | (string & {});

export const xAmzTargetUpdateCapacityReservationSchema: EnumSchema<XAmzTargetUpdateCapacityReservation> =
  s.enumOf<XAmzTargetUpdateCapacityReservation>(XAmzTargetUpdateCapacityReservation);
