import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWorkGroup = {
  AmazonAthenaDeleteWorkGroup: "AmazonAthena.DeleteWorkGroup",
} as const;
export type XAmzTargetDeleteWorkGroup =
  | (typeof XAmzTargetDeleteWorkGroup)[keyof typeof XAmzTargetDeleteWorkGroup]
  | (string & {});

export const xAmzTargetDeleteWorkGroupSchema: EnumSchema<XAmzTargetDeleteWorkGroup> =
  s.enumOf<XAmzTargetDeleteWorkGroup>(XAmzTargetDeleteWorkGroup);
