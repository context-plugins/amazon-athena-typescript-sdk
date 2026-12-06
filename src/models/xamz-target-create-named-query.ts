import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateNamedQuery = {
  AmazonAthenaCreateNamedQuery: "AmazonAthena.CreateNamedQuery",
} as const;
export type XAmzTargetCreateNamedQuery =
  | (typeof XAmzTargetCreateNamedQuery)[keyof typeof XAmzTargetCreateNamedQuery]
  | (string & {});

export const xAmzTargetCreateNamedQuerySchema: EnumSchema<XAmzTargetCreateNamedQuery> =
  s.enumOf<XAmzTargetCreateNamedQuery>(XAmzTargetCreateNamedQuery);
