import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonAthenaNotebookApiSchema,
  type TypeAmazonAthenaNotebookApi,
} from "./type-amazon-athena-notebook-api.js";

export type NotebookMetadata = {
  /** The notebook ID. */
  notebookId?: string;
  /** The name of the notebook. */
  name?: string;
  /** The name of the Spark enabled workgroup to which the notebook belongs. */
  workGroup?: string;
  /** The time when the notebook was created. */
  creationTime?: Date;
  /** The type of notebook. Currently, the only valid type is IPYNB. */
  type?: TypeAmazonAthenaNotebookApi;
  /** The time when the notebook was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookMetadataSchema: Schema<NotebookMetadata> = s.object<NotebookMetadata>(
  {
    notebookId: s.optional(s.string()),
    name: s.optional(s.string()),
    workGroup: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    type: s.optional(s.lazy(() => typeAmazonAthenaNotebookApiSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      notebookId: "NotebookId",
      name: "Name",
      workGroup: "WorkGroup",
      creationTime: "CreationTime",
      type: "Type",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
