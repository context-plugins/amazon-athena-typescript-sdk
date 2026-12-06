import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopQueryExecutionInput = {
  /** The unique ID of the query execution to stop. */
  queryExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopQueryExecutionInputSchema: Schema<StopQueryExecutionInput> =
  s.object<StopQueryExecutionInput>(
    {
      queryExecutionId: s.string(),
      _keysMap: {
        queryExecutionId: "QueryExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
