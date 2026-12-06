import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalculationConfiguration = {
  /** A string that contains the code for the calculation. */
  codeBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationConfigurationSchema: Schema<CalculationConfiguration> =
  s.object<CalculationConfiguration>(
    {
      codeBlock: s.optional(s.string()),
      _keysMap: {
        codeBlock: "CodeBlock",
      },
    },
    { additionalProperties: s.json() },
  );
