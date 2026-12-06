import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedNamedQueryId = {
  /** The unique identifier of the named query. */
  namedQueryId?: string;
  /**
   * The error code returned when the processing request for the named query failed, if applicable.
   */
  errorCode?: string;
  /**
   * The error message returned when the processing request for the named query failed, if
   * applicable.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedNamedQueryIdSchema: Schema<UnprocessedNamedQueryId> =
  s.object<UnprocessedNamedQueryId>(
    {
      namedQueryId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        namedQueryId: "NamedQueryId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
