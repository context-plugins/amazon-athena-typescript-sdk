import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreparedStatementSummary = {
  /** The name of the prepared statement. */
  statementName?: string;
  /** The last modified time of the prepared statement. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preparedStatementSummarySchema: Schema<PreparedStatementSummary> =
  s.object<PreparedStatementSummary>(
    {
      statementName: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        statementName: "StatementName",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
