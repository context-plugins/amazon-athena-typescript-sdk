import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreparedStatement = {
  /** The name of the prepared statement. */
  statementName?: string;
  /** The query string for the prepared statement. */
  queryStatement?: string;
  /** The name of the workgroup to which the prepared statement belongs. */
  workGroupName?: string;
  /** The description of the prepared statement. */
  description?: string;
  /** The last modified time of the prepared statement. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preparedStatementSchema: Schema<PreparedStatement> = s.object<PreparedStatement>(
  {
    statementName: s.optional(s.string()),
    queryStatement: s.optional(s.string()),
    workGroupName: s.optional(s.string()),
    description: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      statementName: "StatementName",
      queryStatement: "QueryStatement",
      workGroupName: "WorkGroupName",
      description: "Description",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
