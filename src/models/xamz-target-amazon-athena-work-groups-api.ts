import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaWorkGroupsApi = {
  AmazonAthenaCreateWorkGroup: "AmazonAthena.CreateWorkGroup",
} as const;
export type XAmzTargetAmazonAthenaWorkGroupsApi =
  | (typeof XAmzTargetAmazonAthenaWorkGroupsApi)[keyof typeof XAmzTargetAmazonAthenaWorkGroupsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaWorkGroupsApiSchema: EnumSchema<XAmzTargetAmazonAthenaWorkGroupsApi> =
  s.enumOf<XAmzTargetAmazonAthenaWorkGroupsApi>(XAmzTargetAmazonAthenaWorkGroupsApi);
