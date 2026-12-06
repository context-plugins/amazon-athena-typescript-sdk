import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaTableMetadataApi = {
  AmazonAthenaGetTableMetadata: "AmazonAthena.GetTableMetadata",
} as const;
export type XAmzTargetAmazonAthenaTableMetadataApi =
  | (typeof XAmzTargetAmazonAthenaTableMetadataApi)[keyof typeof XAmzTargetAmazonAthenaTableMetadataApi]
  | (string & {});

export const xAmzTargetAmazonAthenaTableMetadataApiSchema: EnumSchema<XAmzTargetAmazonAthenaTableMetadataApi> =
  s.enumOf<XAmzTargetAmazonAthenaTableMetadataApi>(XAmzTargetAmazonAthenaTableMetadataApi);
