import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data catalog type. */
export const TypeDataCatalogSummary = {
  Lambda: "LAMBDA",
  Glue: "GLUE",
  Hive: "HIVE",
  Federated: "FEDERATED",
} as const;
export type TypeDataCatalogSummary =
  | (typeof TypeDataCatalogSummary)[keyof typeof TypeDataCatalogSummary]
  | (string & {});

export const typeDataCatalogSummarySchema: EnumSchema<TypeDataCatalogSummary> =
  s.enumOf<TypeDataCatalogSummary>(TypeDataCatalogSummary);
