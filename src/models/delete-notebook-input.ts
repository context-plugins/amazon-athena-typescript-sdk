import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNotebookInput = {
  /** The ID of the notebook to delete. */
  notebookId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNotebookInputSchema: Schema<DeleteNotebookInput> = s.object<DeleteNotebookInput>(
  {
    notebookId: s.string(),
    _keysMap: {
      notebookId: "NotebookId",
    },
  },
  { additionalProperties: s.json() },
);
