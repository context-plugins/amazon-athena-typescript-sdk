import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportNotebookInput = {
  /** The name of the Spark enabled workgroup to import the notebook to. */
  workGroup: string;
  /** The name of the notebook to import. */
  name: string;
  /** The notebook content to be imported. The payload must be in ipynb format. */
  payload?: string;
  /** The notebook content type. Currently, the only valid type is IPYNB. @default "IPYNB" */
  type?: "IPYNB";
  /** A URI that specifies the Amazon S3 location of a notebook file in ipynb format. */
  notebookS3LocationUri?: string;
  /**
   * A unique case-sensitive string used to ensure the request to import the notebook is idempotent
   * (executes only once). This token is listed as not required because Amazon Web Services SDKs
   * (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are
   * not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this
   * token or the action will fail.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importNotebookInputSchema: Schema<ImportNotebookInput> = s.object<ImportNotebookInput>(
  {
    workGroup: s.string(),
    name: s.string(),
    payload: s.optional(s.string()),
    type: s.defaulted(s.literal("IPYNB"), "IPYNB"),
    notebookS3LocationUri: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    _keysMap: {
      workGroup: "WorkGroup",
      name: "Name",
      payload: "Payload",
      type: "Type",
      notebookS3LocationUri: "NotebookS3LocationUri",
      clientRequestToken: "ClientRequestToken",
    },
  },
  { additionalProperties: s.json() },
);
