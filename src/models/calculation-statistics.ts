import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalculationStatistics = {
  /** The data processing unit execution time in milliseconds for the calculation. */
  dpuExecutionInMillis?: number;
  /** The progress of the calculation. */
  progress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationStatisticsSchema: Schema<CalculationStatistics> = s.object<CalculationStatistics>(
  {
    dpuExecutionInMillis: s.optional(s.int()),
    progress: s.optional(s.string()),
    _keysMap: {
      dpuExecutionInMillis: "DpuExecutionInMillis",
      progress: "Progress",
    },
  },
  { additionalProperties: s.json() },
);
