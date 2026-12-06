import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExecutors = {
  AmazonAthenaListExecutors: "AmazonAthena.ListExecutors",
} as const;
export type XAmzTargetListExecutors =
  | (typeof XAmzTargetListExecutors)[keyof typeof XAmzTargetListExecutors]
  | (string & {});

export const xAmzTargetListExecutorsSchema: EnumSchema<XAmzTargetListExecutors> =
  s.enumOf<XAmzTargetListExecutors>(XAmzTargetListExecutors);
