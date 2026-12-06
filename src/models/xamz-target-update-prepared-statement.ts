import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePreparedStatement = {
  AmazonAthenaUpdatePreparedStatement: "AmazonAthena.UpdatePreparedStatement",
} as const;
export type XAmzTargetUpdatePreparedStatement =
  | (typeof XAmzTargetUpdatePreparedStatement)[keyof typeof XAmzTargetUpdatePreparedStatement]
  | (string & {});

export const xAmzTargetUpdatePreparedStatementSchema: EnumSchema<XAmzTargetUpdatePreparedStatement> =
  s.enumOf<XAmzTargetUpdatePreparedStatement>(XAmzTargetUpdatePreparedStatement);
