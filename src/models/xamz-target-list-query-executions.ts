import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListQueryExecutions = {
  AmazonAthenaListQueryExecutions: "AmazonAthena.ListQueryExecutions",
} as const;
export type XAmzTargetListQueryExecutions =
  | (typeof XAmzTargetListQueryExecutions)[keyof typeof XAmzTargetListQueryExecutions]
  | (string & {});

export const xAmzTargetListQueryExecutionsSchema: EnumSchema<XAmzTargetListQueryExecutions> =
  s.enumOf<XAmzTargetListQueryExecutions>(XAmzTargetListQueryExecutions);
