import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDatabases = {
  AmazonAthenaListDatabases: "AmazonAthena.ListDatabases",
} as const;
export type XAmzTargetListDatabases =
  | (typeof XAmzTargetListDatabases)[keyof typeof XAmzTargetListDatabases]
  | (string & {});

export const xAmzTargetListDatabasesSchema: EnumSchema<XAmzTargetListDatabases> =
  s.enumOf<XAmzTargetListDatabases>(XAmzTargetListDatabases);
