import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetNamedQuery = {
  AmazonAthenaGetNamedQuery: "AmazonAthena.GetNamedQuery",
} as const;
export type XAmzTargetGetNamedQuery =
  | (typeof XAmzTargetGetNamedQuery)[keyof typeof XAmzTargetGetNamedQuery]
  | (string & {});

export const xAmzTargetGetNamedQuerySchema: EnumSchema<XAmzTargetGetNamedQuery> =
  s.enumOf<XAmzTargetGetNamedQuery>(XAmzTargetGetNamedQuery);
