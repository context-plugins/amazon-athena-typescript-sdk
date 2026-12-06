import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNotebookSessions = {
  AmazonAthenaListNotebookSessions: "AmazonAthena.ListNotebookSessions",
} as const;
export type XAmzTargetListNotebookSessions =
  | (typeof XAmzTargetListNotebookSessions)[keyof typeof XAmzTargetListNotebookSessions]
  | (string & {});

export const xAmzTargetListNotebookSessionsSchema: EnumSchema<XAmzTargetListNotebookSessions> =
  s.enumOf<XAmzTargetListNotebookSessions>(XAmzTargetListNotebookSessions);
