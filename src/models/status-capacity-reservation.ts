import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the capacity reservation. */
export const StatusCapacityReservation = {
  Pending: "PENDING",
  Active: "ACTIVE",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  UpdatePending: "UPDATE_PENDING",
} as const;
export type StatusCapacityReservation =
  | (typeof StatusCapacityReservation)[keyof typeof StatusCapacityReservation]
  | (string & {});

export const statusCapacityReservationSchema: EnumSchema<StatusCapacityReservation> =
  s.enumOf<StatusCapacityReservation>(StatusCapacityReservation);
