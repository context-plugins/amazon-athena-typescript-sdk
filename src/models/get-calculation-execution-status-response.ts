import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calculationStatisticsSchema, type CalculationStatistics } from "./calculation-statistics.js";
import { calculationStatusSchema, type CalculationStatus } from "./calculation-status.js";

export type GetCalculationExecutionStatusResponse = {
  status?: CalculationStatus;
  statistics?: CalculationStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCalculationExecutionStatusResponseSchema: Schema<GetCalculationExecutionStatusResponse> =
  s.object<GetCalculationExecutionStatusResponse>(
    {
      status: s.optional(s.lazy(() => calculationStatusSchema)),
      statistics: s.optional(s.lazy(() => calculationStatisticsSchema)),
      _keysMap: {
        status: "Status",
        statistics: "Statistics",
      },
    },
    { additionalProperties: s.json() },
  );
