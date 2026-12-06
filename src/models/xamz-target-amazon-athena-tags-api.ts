import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaTagsApi = {
  AmazonAthenaListTagsForResource: "AmazonAthena.ListTagsForResource",
} as const;
export type XAmzTargetAmazonAthenaTagsApi =
  | (typeof XAmzTargetAmazonAthenaTagsApi)[keyof typeof XAmzTargetAmazonAthenaTagsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaTagsApiSchema: EnumSchema<XAmzTargetAmazonAthenaTagsApi> =
  s.enumOf<XAmzTargetAmazonAthenaTagsApi>(XAmzTargetAmazonAthenaTagsApi);
