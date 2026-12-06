import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCapacityReservation = {
  AmazonAthenaCreateCapacityReservation: "AmazonAthena.CreateCapacityReservation",
} as const;
export type XAmzTargetCreateCapacityReservation =
  | (typeof XAmzTargetCreateCapacityReservation)[keyof typeof XAmzTargetCreateCapacityReservation]
  | (string & {});

export const xAmzTargetCreateCapacityReservationSchema: EnumSchema<XAmzTargetCreateCapacityReservation> =
  s.enumOf<XAmzTargetCreateCapacityReservation>(XAmzTargetCreateCapacityReservation);
