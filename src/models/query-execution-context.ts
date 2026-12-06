import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryExecutionContext = {
  /**
   * The name of the database used in the query execution. The database must exist in the catalog.
   */
  database?: string;
  /** The name of the data catalog used in the query execution. */
  catalog?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryExecutionContextSchema: Schema<QueryExecutionContext> = s.object<QueryExecutionContext>(
  {
    database: s.optional(s.string()),
    catalog: s.optional(s.string()),
    _keysMap: {
      database: "Database",
      catalog: "Catalog",
    },
  },
  { additionalProperties: s.json() },
);
