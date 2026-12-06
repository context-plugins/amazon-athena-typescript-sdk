import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaCapacityReservationApi = {
  AmazonAthenaCancelCapacityReservation: "AmazonAthena.CancelCapacityReservation",
} as const;
export type XAmzTargetAmazonAthenaCapacityReservationApi =
  | (typeof XAmzTargetAmazonAthenaCapacityReservationApi)[keyof typeof XAmzTargetAmazonAthenaCapacityReservationApi]
  | (string & {});

export const xAmzTargetAmazonAthenaCapacityReservationApiSchema: EnumSchema<XAmzTargetAmazonAthenaCapacityReservationApi> =
  s.enumOf<XAmzTargetAmazonAthenaCapacityReservationApi>(XAmzTargetAmazonAthenaCapacityReservationApi);
