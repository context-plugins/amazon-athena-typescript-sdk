import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePresignedNotebookUrlResponse = {
  /**
   * The URL of the notebook. The URL includes the authentication token and notebook file name and
   * points directly to the opened notebook.
   */
  notebookUrl: string;
  /** The authentication token for the notebook. */
  authToken: string;
  /** The UTC epoch time when the authentication token expires. */
  authTokenExpirationTime: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPresignedNotebookUrlResponseSchema: Schema<CreatePresignedNotebookUrlResponse> =
  s.object<CreatePresignedNotebookUrlResponse>(
    {
      notebookUrl: s.string(),
      authToken: s.string(),
      authTokenExpirationTime: s.int(),
      _keysMap: {
        notebookUrl: "NotebookUrl",
        authToken: "AuthToken",
        authTokenExpirationTime: "AuthTokenExpirationTime",
      },
    },
    { additionalProperties: s.json() },
  );
