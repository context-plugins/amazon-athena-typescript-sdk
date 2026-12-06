import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type CapacityAllocation = {
  /** The status of the capacity allocation. */
  status: Status;
  /** The status message of the capacity allocation. */
  statusMessage?: string;
  /** The time when the capacity allocation was requested. */
  requestTime: Date;
  /** The time when the capacity allocation request was completed. */
  requestCompletionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityAllocationSchema: Schema<CapacityAllocation> = s.object<CapacityAllocation>(
  {
    status: statusSchema,
    statusMessage: s.optional(s.string()),
    requestTime: s.dateTime(),
    requestCompletionTime: s.optional(s.dateTime()),
    _keysMap: {
      status: "Status",
      statusMessage: "StatusMessage",
      requestTime: "RequestTime",
      requestCompletionTime: "RequestCompletionTime",
    },
  },
  { additionalProperties: s.json() },
);
