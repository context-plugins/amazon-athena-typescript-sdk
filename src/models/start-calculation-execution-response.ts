import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantHvjxbmSchema, type StateVariantHvjxbm } from "./state-variant-hvjxbm.js";

export type StartCalculationExecutionResponse = {
  /** The calculation execution UUID. */
  calculationExecutionId?: string;
  /**
   * CREATING - The calculation is in the process of being created. CREATED - The calculation has
   * been created and is ready to run. QUEUED - The calculation has been queued for processing.
   * RUNNING - The calculation is running. CANCELING - A request to cancel the calculation has been
   * received and the system is working to stop it. CANCELED - The calculation is no longer running
   * as the result of a cancel request. COMPLETED - The calculation has completed without error.
   * FAILED - The calculation failed and is no longer running.
   */
  state?: StateVariantHvjxbm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCalculationExecutionResponseSchema: Schema<StartCalculationExecutionResponse> =
  s.object<StartCalculationExecutionResponse>(
    {
      calculationExecutionId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVariantHvjxbmSchema)),
      _keysMap: {
        calculationExecutionId: "CalculationExecutionId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
