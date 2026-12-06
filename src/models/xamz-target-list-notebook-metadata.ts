import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNotebookMetadata = {
  AmazonAthenaListNotebookMetadata: "AmazonAthena.ListNotebookMetadata",
} as const;
export type XAmzTargetListNotebookMetadata =
  | (typeof XAmzTargetListNotebookMetadata)[keyof typeof XAmzTargetListNotebookMetadata]
  | (string & {});

export const xAmzTargetListNotebookMetadataSchema: EnumSchema<XAmzTargetListNotebookMetadata> =
  s.enumOf<XAmzTargetListNotebookMetadata>(XAmzTargetListNotebookMetadata);
