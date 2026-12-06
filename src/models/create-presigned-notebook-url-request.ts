import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePresignedNotebookUrlRequest = {
  /** The session ID. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPresignedNotebookUrlRequestSchema: Schema<CreatePresignedNotebookUrlRequest> =
  s.object<CreatePresignedNotebookUrlRequest>(
    {
      sessionId: s.string(),
      _keysMap: {
        sessionId: "SessionId",
      },
    },
    { additionalProperties: s.json() },
  );
