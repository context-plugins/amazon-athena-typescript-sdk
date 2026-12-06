import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportNotebookOutput = {
  /** The ID assigned to the imported notebook. */
  notebookId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importNotebookOutputSchema: Schema<ImportNotebookOutput> = s.object<ImportNotebookOutput>(
  {
    notebookId: s.optional(s.string()),
    _keysMap: {
      notebookId: "NotebookId",
    },
  },
  { additionalProperties: s.json() },
);
