import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedPreparedStatementName = {
  /** The name of a prepared statement that could not be returned due to an error. */
  statementName?: string;
  /** The error code returned when the request for the prepared statement failed. */
  errorCode?: string;
  /**
   * The error message containing the reason why the prepared statement could not be returned. The
   * following error messages are possible: INVALID_INPUT - The name of the prepared statement that
   * was provided is not valid (for example, the name is too long). STATEMENT_NOT_FOUND - A prepared
   * statement with the name provided could not be found. UNAUTHORIZED - The requester does not have
   * permission to access the workgroup that contains the prepared statement.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedPreparedStatementNameSchema: Schema<UnprocessedPreparedStatementName> =
  s.object<UnprocessedPreparedStatementName>(
    {
      statementName: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        statementName: "StatementName",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
