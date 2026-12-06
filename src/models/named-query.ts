import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NamedQuery = {
  /** The query name. */
  name: string;
  /** The query description. */
  description?: string;
  /** The database to which the query belongs. */
  database: string;
  /** The SQL statements that make up the query. */
  queryString: string;
  /** The unique identifier of the query. */
  namedQueryId?: string;
  /** The name of the workgroup that contains the named query. */
  workGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namedQuerySchema: Schema<NamedQuery> = s.object<NamedQuery>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    database: s.string(),
    queryString: s.string(),
    namedQueryId: s.optional(s.string()),
    workGroup: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      database: "Database",
      queryString: "QueryString",
      namedQueryId: "NamedQueryId",
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
