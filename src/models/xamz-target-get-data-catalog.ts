import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDataCatalog = {
  AmazonAthenaGetDataCatalog: "AmazonAthena.GetDataCatalog",
} as const;
export type XAmzTargetGetDataCatalog =
  | (typeof XAmzTargetGetDataCatalog)[keyof typeof XAmzTargetGetDataCatalog]
  | (string & {});

export const xAmzTargetGetDataCatalogSchema: EnumSchema<XAmzTargetGetDataCatalog> =
  s.enumOf<XAmzTargetGetDataCatalog>(XAmzTargetGetDataCatalog);
