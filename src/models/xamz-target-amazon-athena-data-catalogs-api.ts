import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaDataCatalogsApi = {
  AmazonAthenaCreateDataCatalog: "AmazonAthena.CreateDataCatalog",
} as const;
export type XAmzTargetAmazonAthenaDataCatalogsApi =
  | (typeof XAmzTargetAmazonAthenaDataCatalogsApi)[keyof typeof XAmzTargetAmazonAthenaDataCatalogsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaDataCatalogsApiSchema: EnumSchema<XAmzTargetAmazonAthenaDataCatalogsApi> =
  s.enumOf<XAmzTargetAmazonAthenaDataCatalogsApi>(XAmzTargetAmazonAthenaDataCatalogsApi);
