import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNotebookMetadata = {
  AmazonAthenaUpdateNotebookMetadata: "AmazonAthena.UpdateNotebookMetadata",
} as const;
export type XAmzTargetUpdateNotebookMetadata =
  | (typeof XAmzTargetUpdateNotebookMetadata)[keyof typeof XAmzTargetUpdateNotebookMetadata]
  | (string & {});

export const xAmzTargetUpdateNotebookMetadataSchema: EnumSchema<XAmzTargetUpdateNotebookMetadata> =
  s.enumOf<XAmzTargetUpdateNotebookMetadata>(XAmzTargetUpdateNotebookMetadata);
