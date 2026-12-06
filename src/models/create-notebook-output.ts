import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNotebookOutput = {
  /** A unique identifier for the notebook. */
  notebookId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNotebookOutputSchema: Schema<CreateNotebookOutput> = s.object<CreateNotebookOutput>(
  {
    notebookId: s.optional(s.string()),
    _keysMap: {
      notebookId: "NotebookId",
    },
  },
  { additionalProperties: s.json() },
);
