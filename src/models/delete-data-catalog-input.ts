import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDataCatalogInput = {
  /** The name of the data catalog to delete. */
  name: string;
  /**
   * Deletes the Athena Data Catalog. You can only use this with the FEDERATED catalogs. You usually
   * perform this before registering the connector with Glue Data Catalog. After deletion, you will
   * have to manage the Glue Connection and Lambda function.
   */
  deleteCatalogOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataCatalogInputSchema: Schema<DeleteDataCatalogInput> = s.object<DeleteDataCatalogInput>(
  {
    name: s.string(),
    deleteCatalogOnly: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      deleteCatalogOnly: "DeleteCatalogOnly",
    },
  },
  { additionalProperties: s.json() },
);
