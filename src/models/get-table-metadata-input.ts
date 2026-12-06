import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTableMetadataInput = {
  /** The name of the data catalog that contains the database and table metadata to return. */
  catalogName: string;
  /** The name of the database that contains the table metadata to return. */
  databaseName: string;
  /** The name of the table for which metadata is returned. */
  tableName: string;
  /**
   * The name of the workgroup for which the metadata is being fetched. Required if requesting an
   * IAM Identity Center enabled Glue Data Catalog.
   */
  workGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableMetadataInputSchema: Schema<GetTableMetadataInput> = s.object<GetTableMetadataInput>(
  {
    catalogName: s.string(),
    databaseName: s.string(),
    tableName: s.string(),
    workGroup: s.optional(s.string()),
    _keysMap: {
      catalogName: "CatalogName",
      databaseName: "DatabaseName",
      tableName: "TableName",
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
