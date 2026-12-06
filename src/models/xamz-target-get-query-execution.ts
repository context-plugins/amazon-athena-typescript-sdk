import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetQueryExecution = {
  AmazonAthenaGetQueryExecution: "AmazonAthena.GetQueryExecution",
} as const;
export type XAmzTargetGetQueryExecution =
  | (typeof XAmzTargetGetQueryExecution)[keyof typeof XAmzTargetGetQueryExecution]
  | (string & {});

export const xAmzTargetGetQueryExecutionSchema: EnumSchema<XAmzTargetGetQueryExecution> =
  s.enumOf<XAmzTargetGetQueryExecution>(XAmzTargetGetQueryExecution);
