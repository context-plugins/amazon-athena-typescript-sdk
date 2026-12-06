import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namedQuerySchema, type NamedQuery } from "./named-query.js";

export type GetNamedQueryOutput = {
  namedQuery?: NamedQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNamedQueryOutputSchema: Schema<GetNamedQueryOutput> = s.object<GetNamedQueryOutput>(
  {
    namedQuery: s.optional(s.lazy(() => namedQuerySchema)),
    _keysMap: {
      namedQuery: "NamedQuery",
    },
  },
  { additionalProperties: s.json() },
);
