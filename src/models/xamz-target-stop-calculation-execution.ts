import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopCalculationExecution = {
  AmazonAthenaStopCalculationExecution: "AmazonAthena.StopCalculationExecution",
} as const;
export type XAmzTargetStopCalculationExecution =
  | (typeof XAmzTargetStopCalculationExecution)[keyof typeof XAmzTargetStopCalculationExecution]
  | (string & {});

export const xAmzTargetStopCalculationExecutionSchema: EnumSchema<XAmzTargetStopCalculationExecution> =
  s.enumOf<XAmzTargetStopCalculationExecution>(XAmzTargetStopCalculationExecution);
