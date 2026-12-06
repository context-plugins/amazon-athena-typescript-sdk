import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namedQuerySchema, type NamedQuery } from "./named-query.js";
import { unprocessedNamedQueryIdSchema, type UnprocessedNamedQueryId } from "./unprocessed-named-query-id.js";

export type BatchGetNamedQueryOutput = {
  /** Information about the named query IDs submitted. */
  namedQueries?: NamedQuery[];
  /** Information about provided query IDs. */
  unprocessedNamedQueryIds?: UnprocessedNamedQueryId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetNamedQueryOutputSchema: Schema<BatchGetNamedQueryOutput> =
  s.object<BatchGetNamedQueryOutput>(
    {
      namedQueries: s.optional(s.array(s.lazy(() => namedQuerySchema))),
      unprocessedNamedQueryIds: s.optional(s.array(s.lazy(() => unprocessedNamedQueryIdSchema))),
      _keysMap: {
        namedQueries: "NamedQueries",
        unprocessedNamedQueryIds: "UnprocessedNamedQueryIds",
      },
    },
    { additionalProperties: s.json() },
  );
