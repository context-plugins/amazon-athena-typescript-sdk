import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCapacityReservation = {
  AmazonAthenaDeleteCapacityReservation: "AmazonAthena.DeleteCapacityReservation",
} as const;
export type XAmzTargetDeleteCapacityReservation =
  | (typeof XAmzTargetDeleteCapacityReservation)[keyof typeof XAmzTargetDeleteCapacityReservation]
  | (string & {});

export const xAmzTargetDeleteCapacityReservationSchema: EnumSchema<XAmzTargetDeleteCapacityReservation> =
  s.enumOf<XAmzTargetDeleteCapacityReservation>(XAmzTargetDeleteCapacityReservation);
