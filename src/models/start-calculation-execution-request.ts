import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  calculationConfigurationSchema,
  type CalculationConfiguration,
} from "./calculation-configuration.js";

export type StartCalculationExecutionRequest = {
  /** The session ID. */
  sessionId: string;
  /** A description of the calculation. */
  description?: string;
  calculationConfiguration?: CalculationConfiguration;
  /**
   * A string that contains the code of the calculation. Use this parameter instead of
   * CalculationConfiguration$CodeBlock, which is deprecated.
   */
  codeBlock?: string;
  /**
   * A unique case-sensitive string used to ensure the request to create the calculation is
   * idempotent (executes only once). If another StartCalculationExecutionRequest is received, the
   * same response is returned and another calculation is not created. If a parameter has changed,
   * an error is returned. This token is listed as not required because Amazon Web Services SDKs
   * (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you
   * are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this
   * token or the action will fail.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCalculationExecutionRequestSchema: Schema<StartCalculationExecutionRequest> =
  s.object<StartCalculationExecutionRequest>(
    {
      sessionId: s.string(),
      description: s.optional(s.string()),
      calculationConfiguration: s.optional(s.lazy(() => calculationConfigurationSchema)),
      codeBlock: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        sessionId: "SessionId",
        description: "Description",
        calculationConfiguration: "CalculationConfiguration",
        codeBlock: "CodeBlock",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
