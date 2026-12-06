import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaNamedQueriesApi = {
  AmazonAthenaBatchGetNamedQuery: "AmazonAthena.BatchGetNamedQuery",
} as const;
export type XAmzTargetAmazonAthenaNamedQueriesApi =
  | (typeof XAmzTargetAmazonAthenaNamedQueriesApi)[keyof typeof XAmzTargetAmazonAthenaNamedQueriesApi]
  | (string & {});

export const xAmzTargetAmazonAthenaNamedQueriesApiSchema: EnumSchema<XAmzTargetAmazonAthenaNamedQueriesApi> =
  s.enumOf<XAmzTargetAmazonAthenaNamedQueriesApi>(XAmzTargetAmazonAthenaNamedQueriesApi);
