import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notebookMetadataSchema, type NotebookMetadata } from "./notebook-metadata.js";

export type GetNotebookMetadataOutput = {
  notebookMetadata?: NotebookMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNotebookMetadataOutputSchema: Schema<GetNotebookMetadataOutput> =
  s.object<GetNotebookMetadataOutput>(
    {
      notebookMetadata: s.optional(s.lazy(() => notebookMetadataSchema)),
      _keysMap: {
        notebookMetadata: "NotebookMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
