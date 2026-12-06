import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePreparedStatement = {
  AmazonAthenaDeletePreparedStatement: "AmazonAthena.DeletePreparedStatement",
} as const;
export type XAmzTargetDeletePreparedStatement =
  | (typeof XAmzTargetDeletePreparedStatement)[keyof typeof XAmzTargetDeletePreparedStatement]
  | (string & {});

export const xAmzTargetDeletePreparedStatementSchema: EnumSchema<XAmzTargetDeletePreparedStatement> =
  s.enumOf<XAmzTargetDeletePreparedStatement>(XAmzTargetDeletePreparedStatement);
