import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaSessionApi = {
  AmazonAthenaGetSession: "AmazonAthena.GetSession",
} as const;
export type XAmzTargetAmazonAthenaSessionApi =
  | (typeof XAmzTargetAmazonAthenaSessionApi)[keyof typeof XAmzTargetAmazonAthenaSessionApi]
  | (string & {});

export const xAmzTargetAmazonAthenaSessionApiSchema: EnumSchema<XAmzTargetAmazonAthenaSessionApi> =
  s.enumOf<XAmzTargetAmazonAthenaSessionApi>(XAmzTargetAmazonAthenaSessionApi);
