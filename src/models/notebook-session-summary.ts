import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotebookSessionSummary = {
  /** The notebook session ID. */
  sessionId?: string;
  /** The time when the notebook session was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookSessionSummarySchema: Schema<NotebookSessionSummary> = s.object<NotebookSessionSummary>(
  {
    sessionId: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      sessionId: "SessionId",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
