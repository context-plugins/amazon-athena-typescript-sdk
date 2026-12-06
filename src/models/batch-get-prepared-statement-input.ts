import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetPreparedStatementInput = {
  /** A list of prepared statement names to return. */
  preparedStatementNames: string[];
  /** The name of the workgroup to which the prepared statements belong. */
  workGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetPreparedStatementInputSchema: Schema<BatchGetPreparedStatementInput> =
  s.object<BatchGetPreparedStatementInput>(
    {
      preparedStatementNames: s.array(s.string()),
      workGroup: s.string(),
      _keysMap: {
        preparedStatementNames: "PreparedStatementNames",
        workGroup: "WorkGroup",
      },
    },
    { additionalProperties: s.json() },
  );
