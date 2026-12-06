import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the session. A description of each state follows. CREATING - The session is being
 * started, including acquiring resources. CREATED - The session has been started. IDLE - The
 * session is able to accept a calculation. BUSY - The session is processing another task and is
 * unable to accept a calculation. TERMINATING - The session is in the process of shutting down.
 * TERMINATED - The session and its resources are no longer running. DEGRADED - The session has no
 * healthy coordinators. FAILED - Due to a failure, the session and its resources are no longer
 * running.
 */
export const StateIdle = {
  Creating: "CREATING",
  Created: "CREATED",
  Idle: "IDLE",
  Busy: "BUSY",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Degraded: "DEGRADED",
  Failed: "FAILED",
} as const;
export type StateIdle = (typeof StateIdle)[keyof typeof StateIdle] | (string & {});

export const stateIdleSchema: EnumSchema<StateIdle> = s.enumOf<StateIdle>(StateIdle);
