import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preparedStatementSchema, type PreparedStatement } from "./prepared-statement.js";
import {
  unprocessedPreparedStatementNameSchema,
  type UnprocessedPreparedStatementName,
} from "./unprocessed-prepared-statement-name.js";

export type BatchGetPreparedStatementOutput = {
  /** The list of prepared statements returned. */
  preparedStatements?: PreparedStatement[];
  /** A list of one or more prepared statements that were requested but could not be returned. */
  unprocessedPreparedStatementNames?: UnprocessedPreparedStatementName[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetPreparedStatementOutputSchema: Schema<BatchGetPreparedStatementOutput> =
  s.object<BatchGetPreparedStatementOutput>(
    {
      preparedStatements: s.optional(s.array(s.lazy(() => preparedStatementSchema))),
      unprocessedPreparedStatementNames: s.optional(
        s.array(s.lazy(() => unprocessedPreparedStatementNameSchema)),
      ),
      _keysMap: {
        preparedStatements: "PreparedStatements",
        unprocessedPreparedStatementNames: "UnprocessedPreparedStatementNames",
      },
    },
    { additionalProperties: s.json() },
  );
