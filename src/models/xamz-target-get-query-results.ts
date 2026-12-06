import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetQueryResults = {
  AmazonAthenaGetQueryResults: "AmazonAthena.GetQueryResults",
} as const;
export type XAmzTargetGetQueryResults =
  | (typeof XAmzTargetGetQueryResults)[keyof typeof XAmzTargetGetQueryResults]
  | (string & {});

export const xAmzTargetGetQueryResultsSchema: EnumSchema<XAmzTargetGetQueryResults> =
  s.enumOf<XAmzTargetGetQueryResults>(XAmzTargetGetQueryResults);
