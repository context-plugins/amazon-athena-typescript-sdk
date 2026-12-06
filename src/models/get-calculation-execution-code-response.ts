import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCalculationExecutionCodeResponse = {
  /** The unencrypted code that was executed for the calculation. */
  codeBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCalculationExecutionCodeResponseSchema: Schema<GetCalculationExecutionCodeResponse> =
  s.object<GetCalculationExecutionCodeResponse>(
    {
      codeBlock: s.optional(s.string()),
      _keysMap: {
        codeBlock: "CodeBlock",
      },
    },
    { additionalProperties: s.json() },
  );
