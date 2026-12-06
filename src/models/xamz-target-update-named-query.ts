import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNamedQuery = {
  AmazonAthenaUpdateNamedQuery: "AmazonAthena.UpdateNamedQuery",
} as const;
export type XAmzTargetUpdateNamedQuery =
  | (typeof XAmzTargetUpdateNamedQuery)[keyof typeof XAmzTargetUpdateNamedQuery]
  | (string & {});

export const xAmzTargetUpdateNamedQuerySchema: EnumSchema<XAmzTargetUpdateNamedQuery> =
  s.enumOf<XAmzTargetUpdateNamedQuery>(XAmzTargetUpdateNamedQuery);
