import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaQueryExecutionsApi = {
  AmazonAthenaBatchGetQueryExecution: "AmazonAthena.BatchGetQueryExecution",
} as const;
export type XAmzTargetAmazonAthenaQueryExecutionsApi =
  | (typeof XAmzTargetAmazonAthenaQueryExecutionsApi)[keyof typeof XAmzTargetAmazonAthenaQueryExecutionsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaQueryExecutionsApiSchema: EnumSchema<XAmzTargetAmazonAthenaQueryExecutionsApi> =
  s.enumOf<XAmzTargetAmazonAthenaQueryExecutionsApi>(XAmzTargetAmazonAthenaQueryExecutionsApi);
