import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePreparedStatement = {
  AmazonAthenaCreatePreparedStatement: "AmazonAthena.CreatePreparedStatement",
} as const;
export type XAmzTargetCreatePreparedStatement =
  | (typeof XAmzTargetCreatePreparedStatement)[keyof typeof XAmzTargetCreatePreparedStatement]
  | (string & {});

export const xAmzTargetCreatePreparedStatementSchema: EnumSchema<XAmzTargetCreatePreparedStatement> =
  s.enumOf<XAmzTargetCreatePreparedStatement>(XAmzTargetCreatePreparedStatement);
