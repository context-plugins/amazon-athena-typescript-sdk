import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A filter for a specific calculation execution state. A description of each state follows.
 * CREATING - The calculation is in the process of being created. CREATED - The calculation has been
 * created and is ready to run. QUEUED - The calculation has been queued for processing. RUNNING -
 * The calculation is running. CANCELING - A request to cancel the calculation has been received and
 * the system is working to stop it. CANCELED - The calculation is no longer running as the result
 * of a cancel request. COMPLETED - The calculation has completed without error. FAILED - The
 * calculation failed and is no lo
 */
export const StateFilter = {
  Creating: "CREATING",
  Created: "CREATED",
  Queued: "QUEUED",
  Running: "RUNNING",
  Canceling: "CANCELING",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StateFilter = (typeof StateFilter)[keyof typeof StateFilter] | (string & {});

export const stateFilterSchema: EnumSchema<StateFilter> = s.enumOf<StateFilter>(StateFilter);
