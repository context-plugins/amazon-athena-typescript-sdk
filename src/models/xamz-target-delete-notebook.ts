import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteNotebook = {
  AmazonAthenaDeleteNotebook: "AmazonAthena.DeleteNotebook",
} as const;
export type XAmzTargetDeleteNotebook =
  | (typeof XAmzTargetDeleteNotebook)[keyof typeof XAmzTargetDeleteNotebook]
  | (string & {});

export const xAmzTargetDeleteNotebookSchema: EnumSchema<XAmzTargetDeleteNotebook> =
  s.enumOf<XAmzTargetDeleteNotebook>(XAmzTargetDeleteNotebook);
