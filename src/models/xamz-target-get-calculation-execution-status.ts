import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCalculationExecutionStatus = {
  AmazonAthenaGetCalculationExecutionStatus: "AmazonAthena.GetCalculationExecutionStatus",
} as const;
export type XAmzTargetGetCalculationExecutionStatus =
  | (typeof XAmzTargetGetCalculationExecutionStatus)[keyof typeof XAmzTargetGetCalculationExecutionStatus]
  | (string & {});

export const xAmzTargetGetCalculationExecutionStatusSchema: EnumSchema<XAmzTargetGetCalculationExecutionStatus> =
  s.enumOf<XAmzTargetGetCalculationExecutionStatus>(XAmzTargetGetCalculationExecutionStatus);
