import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateNotebookMetadataInput = {
  /** The ID of the notebook to update the metadata for. */
  notebookId: string;
  /**
   * A unique case-sensitive string used to ensure the request to create the notebook is idempotent
   * (executes only once). This token is listed as not required because Amazon Web Services SDKs
   * (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are
   * not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this
   * token or the action will fail.
   */
  clientRequestToken?: string;
  /** The name to update the notebook to. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNotebookMetadataInputSchema: Schema<UpdateNotebookMetadataInput> =
  s.object<UpdateNotebookMetadataInput>(
    {
      notebookId: s.string(),
      clientRequestToken: s.optional(s.string()),
      name: s.string(),
      _keysMap: {
        notebookId: "NotebookId",
        clientRequestToken: "ClientRequestToken",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
