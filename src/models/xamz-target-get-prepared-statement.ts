import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPreparedStatement = {
  AmazonAthenaGetPreparedStatement: "AmazonAthena.GetPreparedStatement",
} as const;
export type XAmzTargetGetPreparedStatement =
  | (typeof XAmzTargetGetPreparedStatement)[keyof typeof XAmzTargetGetPreparedStatement]
  | (string & {});

export const xAmzTargetGetPreparedStatementSchema: EnumSchema<XAmzTargetGetPreparedStatement> =
  s.enumOf<XAmzTargetGetPreparedStatement>(XAmzTargetGetPreparedStatement);
