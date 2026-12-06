import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetNotebookMetadataInput = {
  /** The ID of the notebook whose metadata is to be retrieved. */
  notebookId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNotebookMetadataInputSchema: Schema<GetNotebookMetadataInput> =
  s.object<GetNotebookMetadataInput>(
    {
      notebookId: s.string(),
      _keysMap: {
        notebookId: "NotebookId",
      },
    },
    { additionalProperties: s.json() },
  );
