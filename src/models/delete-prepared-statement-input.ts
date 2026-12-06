import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePreparedStatementInput = {
  /** The name of the prepared statement to delete. */
  statementName: string;
  /** The workgroup to which the statement to be deleted belongs. */
  workGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePreparedStatementInputSchema: Schema<DeletePreparedStatementInput> =
  s.object<DeletePreparedStatementInput>(
    {
      statementName: s.string(),
      workGroup: s.string(),
      _keysMap: {
        statementName: "StatementName",
        workGroup: "WorkGroup",
      },
    },
    { additionalProperties: s.json() },
  );
