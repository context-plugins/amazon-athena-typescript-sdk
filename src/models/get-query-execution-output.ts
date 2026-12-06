import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryExecutionSchema, type QueryExecution } from "./query-execution.js";

export type GetQueryExecutionOutput = {
  queryExecution?: QueryExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryExecutionOutputSchema: Schema<GetQueryExecutionOutput> =
  s.object<GetQueryExecutionOutput>(
    {
      queryExecution: s.optional(s.lazy(() => queryExecutionSchema)),
      _keysMap: {
        queryExecution: "QueryExecution",
      },
    },
    { additionalProperties: s.json() },
  );
