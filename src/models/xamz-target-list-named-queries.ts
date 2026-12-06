import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNamedQueries = {
  AmazonAthenaListNamedQueries: "AmazonAthena.ListNamedQueries",
} as const;
export type XAmzTargetListNamedQueries =
  | (typeof XAmzTargetListNamedQueries)[keyof typeof XAmzTargetListNamedQueries]
  | (string & {});

export const xAmzTargetListNamedQueriesSchema: EnumSchema<XAmzTargetListNamedQueries> =
  s.enumOf<XAmzTargetListNamedQueries>(XAmzTargetListNamedQueries);
