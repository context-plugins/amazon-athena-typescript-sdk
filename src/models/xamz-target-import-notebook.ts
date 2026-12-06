import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportNotebook = {
  AmazonAthenaImportNotebook: "AmazonAthena.ImportNotebook",
} as const;
export type XAmzTargetImportNotebook =
  | (typeof XAmzTargetImportNotebook)[keyof typeof XAmzTargetImportNotebook]
  | (string & {});

export const xAmzTargetImportNotebookSchema: EnumSchema<XAmzTargetImportNotebook> =
  s.enumOf<XAmzTargetImportNotebook>(XAmzTargetImportNotebook);
