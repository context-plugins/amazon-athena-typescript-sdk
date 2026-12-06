import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportNotebookInput = {
  /** The ID of the notebook to export. */
  notebookId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportNotebookInputSchema: Schema<ExportNotebookInput> = s.object<ExportNotebookInput>(
  {
    notebookId: s.string(),
    _keysMap: {
      notebookId: "NotebookId",
    },
  },
  { additionalProperties: s.json() },
);
