import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartQueryExecution = {
  AmazonAthenaStartQueryExecution: "AmazonAthena.StartQueryExecution",
} as const;
export type XAmzTargetStartQueryExecution =
  | (typeof XAmzTargetStartQueryExecution)[keyof typeof XAmzTargetStartQueryExecution]
  | (string & {});

export const xAmzTargetStartQueryExecutionSchema: EnumSchema<XAmzTargetStartQueryExecution> =
  s.enumOf<XAmzTargetStartQueryExecution>(XAmzTargetStartQueryExecution);
