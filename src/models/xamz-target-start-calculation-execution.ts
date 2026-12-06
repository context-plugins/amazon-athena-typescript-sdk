import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartCalculationExecution = {
  AmazonAthenaStartCalculationExecution: "AmazonAthena.StartCalculationExecution",
} as const;
export type XAmzTargetStartCalculationExecution =
  | (typeof XAmzTargetStartCalculationExecution)[keyof typeof XAmzTargetStartCalculationExecution]
  | (string & {});

export const xAmzTargetStartCalculationExecutionSchema: EnumSchema<XAmzTargetStartCalculationExecution> =
  s.enumOf<XAmzTargetStartCalculationExecution>(XAmzTargetStartCalculationExecution);
