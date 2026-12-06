import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetWorkGroup = {
  AmazonAthenaGetWorkGroup: "AmazonAthena.GetWorkGroup",
} as const;
export type XAmzTargetGetWorkGroup =
  | (typeof XAmzTargetGetWorkGroup)[keyof typeof XAmzTargetGetWorkGroup]
  | (string & {});

export const xAmzTargetGetWorkGroupSchema: EnumSchema<XAmzTargetGetWorkGroup> =
  s.enumOf<XAmzTargetGetWorkGroup>(XAmzTargetGetWorkGroup);
