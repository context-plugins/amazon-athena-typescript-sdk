import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedQueryExecutionId = {
  /** The unique identifier of the query execution. */
  queryExecutionId?: string;
  /** The error code returned when the query execution failed to process, if applicable. */
  errorCode?: string;
  /** The error message returned when the query execution failed to process, if applicable. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedQueryExecutionIdSchema: Schema<UnprocessedQueryExecutionId> =
  s.object<UnprocessedQueryExecutionId>(
    {
      queryExecutionId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        queryExecutionId: "QueryExecutionId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
