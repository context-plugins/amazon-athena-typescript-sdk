import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A filter for a specific executor state. A description of each state follows. CREATING - The
 * executor is being started, including acquiring resources. CREATED - The executor has been
 * started. REGISTERED - The executor has been registered. TERMINATING - The executor is in the
 * process of shutting down. TERMINATED - The executor is no longer running. FAILED - Due to a
 * failure, the executor is no longer running.
 */
export const ExecutorStateFilter = {
  Creating: "CREATING",
  Created: "CREATED",
  Registered: "REGISTERED",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Failed: "FAILED",
} as const;
export type ExecutorStateFilter =
  | (typeof ExecutorStateFilter)[keyof typeof ExecutorStateFilter]
  | (string & {});

export const executorStateFilterSchema: EnumSchema<ExecutorStateFilter> =
  s.enumOf<ExecutorStateFilter>(ExecutorStateFilter);
