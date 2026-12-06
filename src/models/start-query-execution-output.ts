import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartQueryExecutionOutput = {
  /** The unique ID of the query that ran as a result of this request. */
  queryExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryExecutionOutputSchema: Schema<StartQueryExecutionOutput> =
  s.object<StartQueryExecutionOutput>(
    {
      queryExecutionId: s.optional(s.string()),
      _keysMap: {
        queryExecutionId: "QueryExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
