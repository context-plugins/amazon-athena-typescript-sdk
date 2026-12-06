import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableMetadataSchema, type TableMetadata } from "./table-metadata.js";

export type GetTableMetadataOutput = {
  tableMetadata?: TableMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableMetadataOutputSchema: Schema<GetTableMetadataOutput> = s.object<GetTableMetadataOutput>(
  {
    tableMetadata: s.optional(s.lazy(() => tableMetadataSchema)),
    _keysMap: {
      tableMetadata: "TableMetadata",
    },
  },
  { additionalProperties: s.json() },
);
