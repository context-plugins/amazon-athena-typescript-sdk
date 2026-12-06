import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPreparedStatements = {
  AmazonAthenaListPreparedStatements: "AmazonAthena.ListPreparedStatements",
} as const;
export type XAmzTargetListPreparedStatements =
  | (typeof XAmzTargetListPreparedStatements)[keyof typeof XAmzTargetListPreparedStatements]
  | (string & {});

export const xAmzTargetListPreparedStatementsSchema: EnumSchema<XAmzTargetListPreparedStatements> =
  s.enumOf<XAmzTargetListPreparedStatements>(XAmzTargetListPreparedStatements);
