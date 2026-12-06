import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityAllocationSchema, type CapacityAllocation } from "./capacity-allocation.js";
import {
  statusCapacityReservationSchema,
  type StatusCapacityReservation,
} from "./status-capacity-reservation.js";

export type CapacityReservation = {
  /** The name of the capacity reservation. */
  name: string;
  /** The status of the capacity reservation. */
  status: StatusCapacityReservation;
  /** The number of data processing units requested. */
  targetDpus: number;
  /** The number of data processing units currently allocated. */
  allocatedDpus: number;
  lastAllocation?: CapacityAllocation;
  /** The time of the most recent capacity allocation that succeeded. */
  lastSuccessfulAllocationTime?: Date;
  /** The time in UTC epoch millis when the capacity reservation was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationSchema: Schema<CapacityReservation> = s.object<CapacityReservation>(
  {
    name: s.string(),
    status: statusCapacityReservationSchema,
    targetDpus: s.int(),
    allocatedDpus: s.int(),
    lastAllocation: s.optional(s.lazy(() => capacityAllocationSchema)),
    lastSuccessfulAllocationTime: s.optional(s.dateTime()),
    creationTime: s.dateTime(),
    _keysMap: {
      name: "Name",
      status: "Status",
      targetDpus: "TargetDpus",
      allocatedDpus: "AllocatedDpus",
      lastAllocation: "LastAllocation",
      lastSuccessfulAllocationTime: "LastSuccessfulAllocationTime",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
