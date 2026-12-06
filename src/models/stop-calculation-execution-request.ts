import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopCalculationExecutionRequest = {
  /** The calculation execution UUID. */
  calculationExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopCalculationExecutionRequestSchema: Schema<StopCalculationExecutionRequest> =
  s.object<StopCalculationExecutionRequest>(
    {
      calculationExecutionId: s.string(),
      _keysMap: {
        calculationExecutionId: "CalculationExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
