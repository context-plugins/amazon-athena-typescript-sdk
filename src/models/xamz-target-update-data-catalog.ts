import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDataCatalog = {
  AmazonAthenaUpdateDataCatalog: "AmazonAthena.UpdateDataCatalog",
} as const;
export type XAmzTargetUpdateDataCatalog =
  | (typeof XAmzTargetUpdateDataCatalog)[keyof typeof XAmzTargetUpdateDataCatalog]
  | (string & {});

export const xAmzTargetUpdateDataCatalogSchema: EnumSchema<XAmzTargetUpdateDataCatalog> =
  s.enumOf<XAmzTargetUpdateDataCatalog>(XAmzTargetUpdateDataCatalog);
