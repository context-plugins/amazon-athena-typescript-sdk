import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNotebookInput = {
  /** The name of the Spark enabled workgroup in which the notebook will be created. */
  workGroup: string;
  /**
   * The name of the ipynb file to be created in the Spark workgroup, without the .ipynb extension.
   */
  name: string;
  /**
   * A unique case-sensitive string used to ensure the request to create the notebook is idempotent
   * (executes only once). This token is listed as not required because Amazon Web Services SDKs
   * (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are
   * not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this
   * token or the action will fail.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNotebookInputSchema: Schema<CreateNotebookInput> = s.object<CreateNotebookInput>(
  {
    workGroup: s.string(),
    name: s.string(),
    clientRequestToken: s.optional(s.string()),
    _keysMap: {
      workGroup: "WorkGroup",
      name: "Name",
      clientRequestToken: "ClientRequestToken",
    },
  },
  { additionalProperties: s.json() },
);
