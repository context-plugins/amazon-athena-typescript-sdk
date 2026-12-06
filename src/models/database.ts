import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Database = {
  /** The name of the database. */
  name: string;
  /** An optional description of the database. */
  description?: string;
  /** A set of custom key/value pairs. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseSchema: Schema<Database> = s.object<Database>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
