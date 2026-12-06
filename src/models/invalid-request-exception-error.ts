import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidRequestExceptionError = {
  athenaErrorCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidRequestExceptionErrorSchema: Schema<InvalidRequestExceptionError> =
  s.object<InvalidRequestExceptionError>(
    {
      athenaErrorCode: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        athenaErrorCode: "AthenaErrorCode",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
