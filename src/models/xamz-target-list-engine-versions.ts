import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEngineVersions = {
  AmazonAthenaListEngineVersions: "AmazonAthena.ListEngineVersions",
} as const;
export type XAmzTargetListEngineVersions =
  | (typeof XAmzTargetListEngineVersions)[keyof typeof XAmzTargetListEngineVersions]
  | (string & {});

export const xAmzTargetListEngineVersionsSchema: EnumSchema<XAmzTargetListEngineVersions> =
  s.enumOf<XAmzTargetListEngineVersions>(XAmzTargetListEngineVersions);
