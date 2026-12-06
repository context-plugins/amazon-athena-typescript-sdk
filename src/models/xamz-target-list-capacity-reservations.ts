import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCapacityReservations = {
  AmazonAthenaListCapacityReservations: "AmazonAthena.ListCapacityReservations",
} as const;
export type XAmzTargetListCapacityReservations =
  | (typeof XAmzTargetListCapacityReservations)[keyof typeof XAmzTargetListCapacityReservations]
  | (string & {});

export const xAmzTargetListCapacityReservationsSchema: EnumSchema<XAmzTargetListCapacityReservations> =
  s.enumOf<XAmzTargetListCapacityReservations>(XAmzTargetListCapacityReservations);
