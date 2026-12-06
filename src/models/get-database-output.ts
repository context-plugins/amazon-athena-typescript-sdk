import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { databaseSchema, type Database } from "./database.js";

export type GetDatabaseOutput = {
  database?: Database;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDatabaseOutputSchema: Schema<GetDatabaseOutput> = s.object<GetDatabaseOutput>(
  {
    database: s.optional(s.lazy(() => databaseSchema)),
    _keysMap: {
      database: "Database",
    },
  },
  { additionalProperties: s.json() },
);
