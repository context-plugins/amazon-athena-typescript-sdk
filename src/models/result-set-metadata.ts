import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnInfoSchema, type ColumnInfo } from "./column-info.js";

export type ResultSetMetadata = {
  /** Information about the columns returned in a query result metadata. */
  columnInfo?: ColumnInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSetMetadataSchema: Schema<ResultSetMetadata> = s.object<ResultSetMetadata>(
  {
    columnInfo: s.optional(s.array(s.lazy(() => columnInfoSchema))),
    _keysMap: {
      columnInfo: "ColumnInfo",
    },
  },
  { additionalProperties: s.json() },
);
