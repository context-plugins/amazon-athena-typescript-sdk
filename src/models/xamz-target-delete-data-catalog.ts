import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDataCatalog = {
  AmazonAthenaDeleteDataCatalog: "AmazonAthena.DeleteDataCatalog",
} as const;
export type XAmzTargetDeleteDataCatalog =
  | (typeof XAmzTargetDeleteDataCatalog)[keyof typeof XAmzTargetDeleteDataCatalog]
  | (string & {});

export const xAmzTargetDeleteDataCatalogSchema: EnumSchema<XAmzTargetDeleteDataCatalog> =
  s.enumOf<XAmzTargetDeleteDataCatalog>(XAmzTargetDeleteDataCatalog);
