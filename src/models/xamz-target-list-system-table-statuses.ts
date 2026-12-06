import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSystemTableStatuses = {
  AmazonAthenaListSystemTableStatuses: "AmazonAthena.ListSystemTableStatuses",
} as const;
export type XAmzTargetListSystemTableStatuses =
  | (typeof XAmzTargetListSystemTableStatuses)[keyof typeof XAmzTargetListSystemTableStatuses]
  | (string & {});

export const xAmzTargetListSystemTableStatusesSchema: EnumSchema<XAmzTargetListSystemTableStatuses> =
  s.enumOf<XAmzTargetListSystemTableStatuses>(XAmzTargetListSystemTableStatuses);
