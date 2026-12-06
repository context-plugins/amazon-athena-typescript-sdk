import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSetMetadataSchema, type ResultSetMetadata } from "./result-set-metadata.js";
import { rowSchema, type Row } from "./row.js";

export type ResultSet = {
  /** The rows in the table. */
  rows?: Row[];
  resultSetMetadata?: ResultSetMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSetSchema: Schema<ResultSet> = s.object<ResultSet>(
  {
    rows: s.optional(s.array(s.lazy(() => rowSchema))),
    resultSetMetadata: s.optional(s.lazy(() => resultSetMetadataSchema)),
    _keysMap: {
      rows: "Rows",
      resultSetMetadata: "ResultSetMetadata",
    },
  },
  { additionalProperties: s.json() },
);
