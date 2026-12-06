import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaOperationsApi = {
  AmazonAthenaTerminateSession: "AmazonAthena.TerminateSession",
} as const;
export type XAmzTargetAmazonAthenaOperationsApi =
  | (typeof XAmzTargetAmazonAthenaOperationsApi)[keyof typeof XAmzTargetAmazonAthenaOperationsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaOperationsApiSchema: EnumSchema<XAmzTargetAmazonAthenaOperationsApi> =
  s.enumOf<XAmzTargetAmazonAthenaOperationsApi>(XAmzTargetAmazonAthenaOperationsApi);
