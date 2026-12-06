import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNamedQueryOutput = {
  /** The unique ID of the query. */
  namedQueryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNamedQueryOutputSchema: Schema<CreateNamedQueryOutput> = s.object<CreateNamedQueryOutput>(
  {
    namedQueryId: s.optional(s.string()),
    _keysMap: {
      namedQueryId: "NamedQueryId",
    },
  },
  { additionalProperties: s.json() },
);
