import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateIdleSchema, type StateIdle } from "./state-idle.js";

export type StartSessionResponse = {
  /** The session ID. */
  sessionId?: string;
  /**
   * The state of the session. A description of each state follows. CREATING - The session is being
   * started, including acquiring resources. CREATED - The session has been started. IDLE - The
   * session is able to accept a calculation. BUSY - The session is processing another task and is
   * unable to accept a calculation. TERMINATING - The session is in the process of shutting down.
   * TERMINATED - The session and its resources are no longer running. DEGRADED - The session has no
   * healthy coordinators. FAILED - Due to a failure, the session and its resources are no longer
   * running.
   */
  state?: StateIdle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionResponseSchema: Schema<StartSessionResponse> = s.object<StartSessionResponse>(
  {
    sessionId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateIdleSchema)),
    _keysMap: {
      sessionId: "SessionId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
