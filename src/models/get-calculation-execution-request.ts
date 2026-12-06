import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCalculationExecutionRequest = {
  /** The calculation execution UUID. */
  calculationExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCalculationExecutionRequestSchema: Schema<GetCalculationExecutionRequest> =
  s.object<GetCalculationExecutionRequest>(
    {
      calculationExecutionId: s.string(),
      _keysMap: {
        calculationExecutionId: "CalculationExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
