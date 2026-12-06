import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCalculationExecutionCode = {
  AmazonAthenaGetCalculationExecutionCode: "AmazonAthena.GetCalculationExecutionCode",
} as const;
export type XAmzTargetGetCalculationExecutionCode =
  | (typeof XAmzTargetGetCalculationExecutionCode)[keyof typeof XAmzTargetGetCalculationExecutionCode]
  | (string & {});

export const xAmzTargetGetCalculationExecutionCodeSchema: EnumSchema<XAmzTargetGetCalculationExecutionCode> =
  s.enumOf<XAmzTargetGetCalculationExecutionCode>(XAmzTargetGetCalculationExecutionCode);
