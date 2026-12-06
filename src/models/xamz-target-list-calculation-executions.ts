import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCalculationExecutions = {
  AmazonAthenaListCalculationExecutions: "AmazonAthena.ListCalculationExecutions",
} as const;
export type XAmzTargetListCalculationExecutions =
  | (typeof XAmzTargetListCalculationExecutions)[keyof typeof XAmzTargetListCalculationExecutions]
  | (string & {});

export const xAmzTargetListCalculationExecutionsSchema: EnumSchema<XAmzTargetListCalculationExecutions> =
  s.enumOf<XAmzTargetListCalculationExecutions>(XAmzTargetListCalculationExecutions);
