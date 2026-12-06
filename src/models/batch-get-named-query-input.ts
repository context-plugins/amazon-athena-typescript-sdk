import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetNamedQueryInput = {
  /** An array of query IDs. */
  namedQueryIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetNamedQueryInputSchema: Schema<BatchGetNamedQueryInput> =
  s.object<BatchGetNamedQueryInput>(
    {
      namedQueryIds: s.array(s.string()),
      _keysMap: {
        namedQueryIds: "NamedQueryIds",
      },
    },
    { additionalProperties: s.json() },
  );
