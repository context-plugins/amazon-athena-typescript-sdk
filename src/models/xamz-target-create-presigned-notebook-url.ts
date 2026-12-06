import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePresignedNotebookUrl = {
  AmazonAthenaCreatePresignedNotebookUrl: "AmazonAthena.CreatePresignedNotebookUrl",
} as const;
export type XAmzTargetCreatePresignedNotebookUrl =
  | (typeof XAmzTargetCreatePresignedNotebookUrl)[keyof typeof XAmzTargetCreatePresignedNotebookUrl]
  | (string & {});

export const xAmzTargetCreatePresignedNotebookUrlSchema: EnumSchema<XAmzTargetCreatePresignedNotebookUrl> =
  s.enumOf<XAmzTargetCreatePresignedNotebookUrl>(XAmzTargetCreatePresignedNotebookUrl);
