import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateIdleSchema, type StateIdle } from "./state-idle.js";

export type SessionStatus = {
  /** The date and time that the session started. */
  startDateTime?: Date;
  /** The most recent date and time that the session was modified. */
  lastModifiedDateTime?: Date;
  /** The date and time that the session ended. */
  endDateTime?: Date;
  /**
   * The date and time starting at which the session became idle. Can be empty if the session is not
   * currently idle.
   */
  idleSinceDateTime?: Date;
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
  /**
   * The reason for the session state change (for example, canceled because the session was
   * terminated).
   */
  stateChangeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionStatusSchema: Schema<SessionStatus> = s.object<SessionStatus>(
  {
    startDateTime: s.optional(s.dateTime()),
    lastModifiedDateTime: s.optional(s.dateTime()),
    endDateTime: s.optional(s.dateTime()),
    idleSinceDateTime: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateIdleSchema)),
    stateChangeReason: s.optional(s.string()),
    _keysMap: {
      startDateTime: "StartDateTime",
      lastModifiedDateTime: "LastModifiedDateTime",
      endDateTime: "EndDateTime",
      idleSinceDateTime: "IdleSinceDateTime",
      state: "State",
      stateChangeReason: "StateChangeReason",
    },
  },
  { additionalProperties: s.json() },
);
