import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePreparedStatementInput = {
  /** The name of the prepared statement. */
  statementName: string;
  /** The name of the workgroup to which the prepared statement belongs. */
  workGroup: string;
  /** The query string for the prepared statement. */
  queryStatement: string;
  /** The description of the prepared statement. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPreparedStatementInputSchema: Schema<CreatePreparedStatementInput> =
  s.object<CreatePreparedStatementInput>(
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
