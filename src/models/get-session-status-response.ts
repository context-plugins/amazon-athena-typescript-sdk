import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionStatusSchema, type SessionStatus } from "./session-status.js";

export type GetSessionStatusResponse = {
  /** The session ID. */
  sessionId?: string;
  status?: SessionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionStatusResponseSchema: Schema<GetSessionStatusResponse> =
  s.object<GetSessionStatusResponse>(
    {
      sessionId: s.optional(s.string()),
      status: s.optional(s.lazy(() => sessionStatusSchema)),
      _keysMap: {
        sessionId: "SessionId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
