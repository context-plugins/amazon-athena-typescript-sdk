import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportNotebook = {
  AmazonAthenaExportNotebook: "AmazonAthena.ExportNotebook",
} as const;
export type XAmzTargetExportNotebook =
  | (typeof XAmzTargetExportNotebook)[keyof typeof XAmzTargetExportNotebook]
  | (string & {});

export const xAmzTargetExportNotebookSchema: EnumSchema<XAmzTargetExportNotebook> =
  s.enumOf<XAmzTargetExportNotebook>(XAmzTargetExportNotebook);
