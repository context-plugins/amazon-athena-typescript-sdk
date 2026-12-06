import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calculationStatusSchema, type CalculationStatus } from "./calculation-status.js";

export type CalculationSummary = {
  /** The calculation execution UUID. */
  calculationExecutionId?: string;
  /** A description of the calculation. */
  description?: string;
  status?: CalculationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationSummarySchema: Schema<CalculationSummary> = s.object<CalculationSummary>(
  {
    calculationExecutionId: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => calculationStatusSchema)),
    _keysMap: {
      calculationExecutionId: "CalculationExecutionId",
      description: "Description",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
