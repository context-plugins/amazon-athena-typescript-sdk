import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of data catalog to update. Specify LAMBDA for a federated catalog, HIVE for an
 * external hive metastore, or GLUE for an Glue Data Catalog.
 */
export const TypeUpdateDataCatalogInput = {
  Lambda: "LAMBDA",
  Glue: "GLUE",
  Hive: "HIVE",
  Federated: "FEDERATED",
} as const;
export type TypeUpdateDataCatalogInput =
  | (typeof TypeUpdateDataCatalogInput)[keyof typeof TypeUpdateDataCatalogInput]
  | (string & {});

export const typeUpdateDataCatalogInputSchema: EnumSchema<TypeUpdateDataCatalogInput> =
  s.enumOf<TypeUpdateDataCatalogInput>(TypeUpdateDataCatalogInput);
