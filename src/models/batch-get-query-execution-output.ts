import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryExecutionSchema, type QueryExecution } from "./query-execution.js";
import {
  unprocessedQueryExecutionIdSchema,
  type UnprocessedQueryExecutionId,
} from "./unprocessed-query-execution-id.js";

export type BatchGetQueryExecutionOutput = {
  /** Information about a query execution. */
  queryExecutions?: QueryExecution[];
  /** Information about the query executions that failed to run. */
  unprocessedQueryExecutionIds?: UnprocessedQueryExecutionId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetQueryExecutionOutputSchema: Schema<BatchGetQueryExecutionOutput> =
  s.object<BatchGetQueryExecutionOutput>(
    {
      queryExecutions: s.optional(s.array(s.lazy(() => queryExecutionSchema))),
      unprocessedQueryExecutionIds: s.optional(s.array(s.lazy(() => unprocessedQueryExecutionIdSchema))),
      _keysMap: {
        queryExecutions: "QueryExecutions",
        unprocessedQueryExecutionIds: "UnprocessedQueryExecutionIds",
      },
    },
    { additionalProperties: s.json() },
  );
