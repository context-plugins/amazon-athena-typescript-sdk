import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNamedQueryInput = {
  /** The query name. */
  name: string;
  /** The query description. */
  description?: string;
  /** The database to which the query belongs. */
  database: string;
  /** The contents of the query with all query statements. */
  queryString: string;
  /**
   * A unique case-sensitive string used to ensure the request to create the query is idempotent
   * (executes only once). If another CreateNamedQuery request is received, the same response is
   * returned and another query is not created. If a parameter has changed, for example, the
   * QueryString, an error is returned. This token is listed as not required because Amazon Web
   * Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for
   * users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you
   * must provide this token or the action will fail.
   */
  clientRequestToken?: string;
  /** The name of the workgroup in which the named query is being created. */
  workGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNamedQueryInputSchema: Schema<CreateNamedQueryInput> = s.object<CreateNamedQueryInput>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    database: s.string(),
    queryString: s.string(),
    clientRequestToken: s.optional(s.string()),
    workGroup: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      database: "Database",
      queryString: "QueryString",
      clientRequestToken: "ClientRequestToken",
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
