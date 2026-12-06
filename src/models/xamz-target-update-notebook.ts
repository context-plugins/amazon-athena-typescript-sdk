import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNotebook = {
  AmazonAthenaUpdateNotebook: "AmazonAthena.UpdateNotebook",
} as const;
export type XAmzTargetUpdateNotebook =
  | (typeof XAmzTargetUpdateNotebook)[keyof typeof XAmzTargetUpdateNotebook]
  | (string & {});

export const xAmzTargetUpdateNotebookSchema: EnumSchema<XAmzTargetUpdateNotebook> =
  s.enumOf<XAmzTargetUpdateNotebook>(XAmzTargetUpdateNotebook);
