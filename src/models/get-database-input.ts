import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDatabaseInput = {
  /** The name of the data catalog that contains the database to return. */
  catalogName: string;
  /** The name of the database to return. */
  databaseName: string;
  /**
   * The name of the workgroup for which the metadata is being fetched. Required if requesting an
   * IAM Identity Center enabled Glue Data Catalog.
   */
  workGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDatabaseInputSchema: Schema<GetDatabaseInput> = s.object<GetDatabaseInput>(
  {
    catalogName: s.string(),
    databaseName: s.string(),
    workGroup: s.optional(s.string()),
    _keysMap: {
      catalogName: "CatalogName",
      databaseName: "DatabaseName",
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
