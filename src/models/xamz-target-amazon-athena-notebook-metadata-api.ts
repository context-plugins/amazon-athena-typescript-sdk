import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaNotebookMetadataApi = {
  AmazonAthenaGetNotebookMetadata: "AmazonAthena.GetNotebookMetadata",
} as const;
export type XAmzTargetAmazonAthenaNotebookMetadataApi =
  | (typeof XAmzTargetAmazonAthenaNotebookMetadataApi)[keyof typeof XAmzTargetAmazonAthenaNotebookMetadataApi]
  | (string & {});

export const xAmzTargetAmazonAthenaNotebookMetadataApiSchema: EnumSchema<XAmzTargetAmazonAthenaNotebookMetadataApi> =
  s.enumOf<XAmzTargetAmazonAthenaNotebookMetadataApi>(XAmzTargetAmazonAthenaNotebookMetadataApi);
