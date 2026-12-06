import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * CREATING - The calculation is in the process of being created. CREATED - The calculation has been
 * created and is ready to run. QUEUED - The calculation has been queued for processing. RUNNING -
 * The calculation is running. CANCELING - A request to cancel the calculation has been received and
 * the system is working to stop it. CANCELED - The calculation is no longer running as the result
 * of a cancel request. COMPLETED - The calculation has completed without error. FAILED - The
 * calculation failed and is no longer running.
 */
export const StateVariantHvjxbm = {
  Creating: "CREATING",
  Created: "CREATED",
  Queued: "QUEUED",
  Running: "RUNNING",
  Canceling: "CANCELING",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StateVariantHvjxbm = (typeof StateVariantHvjxbm)[keyof typeof StateVariantHvjxbm] | (string & {});

export const stateVariantHvjxbmSchema: EnumSchema<StateVariantHvjxbm> =
  s.enumOf<StateVariantHvjxbm>(StateVariantHvjxbm);
