import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopQueryExecution = {
  AmazonAthenaStopQueryExecution: "AmazonAthena.StopQueryExecution",
} as const;
export type XAmzTargetStopQueryExecution =
  | (typeof XAmzTargetStopQueryExecution)[keyof typeof XAmzTargetStopQueryExecution]
  | (string & {});

export const xAmzTargetStopQueryExecutionSchema: EnumSchema<XAmzTargetStopQueryExecution> =
  s.enumOf<XAmzTargetStopQueryExecution>(XAmzTargetStopQueryExecution);
