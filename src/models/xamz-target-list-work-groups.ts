import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWorkGroups = {
  AmazonAthenaListWorkGroups: "AmazonAthena.ListWorkGroups",
} as const;
export type XAmzTargetListWorkGroups =
  | (typeof XAmzTargetListWorkGroups)[keyof typeof XAmzTargetListWorkGroups]
  | (string & {});

export const xAmzTargetListWorkGroupsSchema: EnumSchema<XAmzTargetListWorkGroups> =
  s.enumOf<XAmzTargetListWorkGroups>(XAmzTargetListWorkGroups);
