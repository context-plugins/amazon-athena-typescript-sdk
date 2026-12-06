import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set this to DATA_ROWS or empty, GetQueryResults returns the query results in rows. If
 * set to DATA_MANIFEST, it returns the manifest file in rows. Only the query types CREATE TABLE AS
 * SELECT, UNLOAD, and INSERT can generate a manifest file. If you use DATA_MANIFEST for other query
 * types, the query will fail.
 */
export const QueryResultType = {
  DataManifest: "DATA_MANIFEST",
  DataRows: "DATA_ROWS",
} as const;
export type QueryResultType = (typeof QueryResultType)[keyof typeof QueryResultType] | (string & {});

export const queryResultTypeSchema: EnumSchema<QueryResultType> = s.enumOf<QueryResultType>(QueryResultType);
