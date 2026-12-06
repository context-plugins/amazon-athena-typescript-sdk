import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetNamedQueryInput = {
  /** The unique ID of the query. Use ListNamedQueries to get query IDs. */
  namedQueryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNamedQueryInputSchema: Schema<GetNamedQueryInput> = s.object<GetNamedQueryInput>(
  {
    namedQueryId: s.string(),
    _keysMap: {
      namedQueryId: "NamedQueryId",
    },
  },
  { additionalProperties: s.json() },
);
