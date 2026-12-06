import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCapacityReservation = {
  AmazonAthenaGetCapacityReservation: "AmazonAthena.GetCapacityReservation",
} as const;
export type XAmzTargetGetCapacityReservation =
  | (typeof XAmzTargetGetCapacityReservation)[keyof typeof XAmzTargetGetCapacityReservation]
  | (string & {});

export const xAmzTargetGetCapacityReservationSchema: EnumSchema<XAmzTargetGetCapacityReservation> =
  s.enumOf<XAmzTargetGetCapacityReservation>(XAmzTargetGetCapacityReservation);
