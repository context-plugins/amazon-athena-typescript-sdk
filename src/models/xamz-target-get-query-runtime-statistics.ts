import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetQueryRuntimeStatistics = {
  AmazonAthenaGetQueryRuntimeStatistics: "AmazonAthena.GetQueryRuntimeStatistics",
} as const;
export type XAmzTargetGetQueryRuntimeStatistics =
  | (typeof XAmzTargetGetQueryRuntimeStatistics)[keyof typeof XAmzTargetGetQueryRuntimeStatistics]
  | (string & {});

export const xAmzTargetGetQueryRuntimeStatisticsSchema: EnumSchema<XAmzTargetGetQueryRuntimeStatistics> =
  s.enumOf<XAmzTargetGetQueryRuntimeStatistics>(XAmzTargetGetQueryRuntimeStatistics);
