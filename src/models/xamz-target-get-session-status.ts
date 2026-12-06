import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSessionStatus = {
  AmazonAthenaGetSessionStatus: "AmazonAthena.GetSessionStatus",
} as const;
export type XAmzTargetGetSessionStatus =
  | (typeof XAmzTargetGetSessionStatus)[keyof typeof XAmzTargetGetSessionStatus]
  | (string & {});

export const xAmzTargetGetSessionStatusSchema: EnumSchema<XAmzTargetGetSessionStatus> =
  s.enumOf<XAmzTargetGetSessionStatus>(XAmzTargetGetSessionStatus);
