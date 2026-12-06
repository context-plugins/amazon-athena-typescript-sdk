import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaPreparedStatementsApi = {
  AmazonAthenaBatchGetPreparedStatement: "AmazonAthena.BatchGetPreparedStatement",
} as const;
export type XAmzTargetAmazonAthenaPreparedStatementsApi =
  | (typeof XAmzTargetAmazonAthenaPreparedStatementsApi)[keyof typeof XAmzTargetAmazonAthenaPreparedStatementsApi]
  | (string & {});

export const xAmzTargetAmazonAthenaPreparedStatementsApiSchema: EnumSchema<XAmzTargetAmazonAthenaPreparedStatementsApi> =
  s.enumOf<XAmzTargetAmazonAthenaPreparedStatementsApi>(XAmzTargetAmazonAthenaPreparedStatementsApi);
