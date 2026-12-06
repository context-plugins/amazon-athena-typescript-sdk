import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data catalog to create: LAMBDA for a federated catalog, GLUE for an Glue Data
 * Catalog, and HIVE for an external Apache Hive metastore. FEDERATED is a federated catalog for
 * which Athena creates the connection and the Lambda function for you based on the parameters that
 * you pass.
 */
export const TypeDataCatalog = {
  Lambda: "LAMBDA",
  Glue: "GLUE",
  Hive: "HIVE",
  Federated: "FEDERATED",
} as const;
export type TypeDataCatalog = (typeof TypeDataCatalog)[keyof typeof TypeDataCatalog] | (string & {});

export const typeDataCatalogSchema: EnumSchema<TypeDataCatalog> = s.enumOf<TypeDataCatalog>(TypeDataCatalog);
