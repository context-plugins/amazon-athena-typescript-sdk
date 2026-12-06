import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateWorkGroup = {
  AmazonAthenaUpdateWorkGroup: "AmazonAthena.UpdateWorkGroup",
} as const;
export type XAmzTargetUpdateWorkGroup =
  | (typeof XAmzTargetUpdateWorkGroup)[keyof typeof XAmzTargetUpdateWorkGroup]
  | (string & {});

export const xAmzTargetUpdateWorkGroupSchema: EnumSchema<XAmzTargetUpdateWorkGroup> =
  s.enumOf<XAmzTargetUpdateWorkGroup>(XAmzTargetUpdateWorkGroup);
