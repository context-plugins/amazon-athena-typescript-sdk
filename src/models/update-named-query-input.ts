import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateNamedQueryInput = {
  /** The unique identifier (UUID) of the query. */
  namedQueryId: string;
  /** The name of the query. */
  name: string;
  /** The query description. */
  description?: string;
  /** The contents of the query with all query statements. */
  queryString: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNamedQueryInputSchema: Schema<UpdateNamedQueryInput> = s.object<UpdateNamedQueryInput>(
  {
    namedQueryId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    queryString: s.string(),
    _keysMap: {
      namedQueryId: "NamedQueryId",
      name: "Name",
      description: "Description",
      queryString: "QueryString",
    },
  },
  { additionalProperties: s.json() },
);
