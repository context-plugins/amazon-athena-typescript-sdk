import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateNotebookInput = {
  /** The ID of the notebook to update. */
  notebookId: string;
  /** The updated content for the notebook. */
  payload: string;
  /** The notebook content type. Currently, the only valid type is IPYNB. @default "IPYNB" */
  type?: "IPYNB";
  /** The active notebook session ID. Required if the notebook has an active session. */
  sessionId?: string;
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

export const updateNotebookInputSchema: Schema<UpdateNotebookInput> = s.object<UpdateNotebookInput>(
  {
    notebookId: s.string(),
    payload: s.string(),
    type: s.defaulted(s.literal("IPYNB"), "IPYNB"),
    sessionId: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    _keysMap: {
      notebookId: "NotebookId",
      payload: "Payload",
      type: "Type",
      sessionId: "SessionId",
      clientRequestToken: "ClientRequestToken",
    },
  },
  { additionalProperties: s.json() },
);
