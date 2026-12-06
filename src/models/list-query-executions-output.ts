import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListQueryExecutionsOutput = {
  /** The unique IDs of each query execution as an array of strings. */
  queryExecutionIds?: string[];
  /** A token to be used by the next request if this request is truncated. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueryExecutionsOutputSchema: Schema<ListQueryExecutionsOutput> =
  s.object<ListQueryExecutionsOutput>(
    {
      queryExecutionIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        queryExecutionIds: "QueryExecutionIds",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
