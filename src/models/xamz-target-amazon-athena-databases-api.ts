import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaDatabasesApi = {
  AmazonAthenaGetDatabase: "AmazonAthena.GetDatabase",
} as const;
export type XAmzTargetAmazonAthenaDatabasesApi =
  | (typeof XAmzTargetAmazonAthenaDatabasesApi)[keyof typeof XAmzTargetAmazonAthenaDatabasesApi]
  | (string & {});

export const xAmzTargetAmazonAthenaDatabasesApiSchema: EnumSchema<XAmzTargetAmazonAthenaDatabasesApi> =
  s.enumOf<XAmzTargetAmazonAthenaDatabasesApi>(XAmzTargetAmazonAthenaDatabasesApi);
