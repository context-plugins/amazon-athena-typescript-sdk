import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePreparedStatementInput = {
  /** The name of the prepared statement. */
  statementName: string;
  /** The workgroup for the prepared statement. */
  workGroup: string;
  /** The query string for the prepared statement. */
  queryStatement: string;
  /** The description of the prepared statement. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePreparedStatementInputSchema: Schema<UpdatePreparedStatementInput> =
  s.object<UpdatePreparedStatementInput>(
    {
      statementName: s.string(),
      workGroup: s.string(),
      queryStatement: s.string(),
      description: s.optional(s.string()),
      _keysMap: {
        statementName: "StatementName",
        workGroup: "WorkGroup",
        queryStatement: "QueryStatement",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
