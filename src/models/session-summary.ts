import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";
import { sessionStatusSchema, type SessionStatus } from "./session-status.js";

export type SessionSummary = {
  /** The session ID. */
  sessionId?: string;
  /** The session description. */
  description?: string;
  engineVersion?: EngineVersion;
  /** The notebook version. */
  notebookVersion?: string;
  status?: SessionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSummarySchema: Schema<SessionSummary> = s.object<SessionSummary>(
  {
    sessionId: s.optional(s.string()),
    description: s.optional(s.string()),
    engineVersion: s.optional(s.lazy(() => engineVersionSchema)),
    notebookVersion: s.optional(s.string()),
    status: s.optional(s.lazy(() => sessionStatusSchema)),
    _keysMap: {
      sessionId: "SessionId",
      description: "Description",
      engineVersion: "EngineVersion",
      notebookVersion: "NotebookVersion",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
