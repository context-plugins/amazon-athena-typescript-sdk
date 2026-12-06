import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteNamedQuery = {
  AmazonAthenaDeleteNamedQuery: "AmazonAthena.DeleteNamedQuery",
} as const;
export type XAmzTargetDeleteNamedQuery =
  | (typeof XAmzTargetDeleteNamedQuery)[keyof typeof XAmzTargetDeleteNamedQuery]
  | (string & {});

export const xAmzTargetDeleteNamedQuerySchema: EnumSchema<XAmzTargetDeleteNamedQuery> =
  s.enumOf<XAmzTargetDeleteNamedQuery>(XAmzTargetDeleteNamedQuery);
