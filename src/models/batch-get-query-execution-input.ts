import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetQueryExecutionInput = {
  /** An array of query execution IDs. */
  queryExecutionIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetQueryExecutionInputSchema: Schema<BatchGetQueryExecutionInput> =
  s.object<BatchGetQueryExecutionInput>(
    {
      queryExecutionIds: s.array(s.string()),
      _keysMap: {
        queryExecutionIds: "QueryExecutionIds",
      },
    },
    { additionalProperties: s.json() },
  );
