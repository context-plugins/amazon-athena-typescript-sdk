import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaNotebookApi = {
  AmazonAthenaCreateNotebook: "AmazonAthena.CreateNotebook",
} as const;
export type XAmzTargetAmazonAthenaNotebookApi =
  | (typeof XAmzTargetAmazonAthenaNotebookApi)[keyof typeof XAmzTargetAmazonAthenaNotebookApi]
  | (string & {});

export const xAmzTargetAmazonAthenaNotebookApiSchema: EnumSchema<XAmzTargetAmazonAthenaNotebookApi> =
  s.enumOf<XAmzTargetAmazonAthenaNotebookApi>(XAmzTargetAmazonAthenaNotebookApi);
