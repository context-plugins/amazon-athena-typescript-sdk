import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notebookMetadataSchema, type NotebookMetadata } from "./notebook-metadata.js";

export type ExportNotebookOutput = {
  notebookMetadata?: NotebookMetadata;
  /** The content of the exported notebook. */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportNotebookOutputSchema: Schema<ExportNotebookOutput> = s.object<ExportNotebookOutput>(
  {
    notebookMetadata: s.optional(s.lazy(() => notebookMetadataSchema)),
    payload: s.optional(s.string()),
    _keysMap: {
      notebookMetadata: "NotebookMetadata",
      payload: "Payload",
    },
  },
  { additionalProperties: s.json() },
);
