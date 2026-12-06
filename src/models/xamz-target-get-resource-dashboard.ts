import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourceDashboard = {
  AmazonAthenaGetResourceDashboard: "AmazonAthena.GetResourceDashboard",
} as const;
export type XAmzTargetGetResourceDashboard =
  | (typeof XAmzTargetGetResourceDashboard)[keyof typeof XAmzTargetGetResourceDashboard]
  | (string & {});

export const xAmzTargetGetResourceDashboardSchema: EnumSchema<XAmzTargetGetResourceDashboard> =
  s.enumOf<XAmzTargetGetResourceDashboard>(XAmzTargetGetResourceDashboard);
