import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calculationResultSchema, type CalculationResult } from "./calculation-result.js";
import { calculationStatisticsSchema, type CalculationStatistics } from "./calculation-statistics.js";
import { calculationStatusSchema, type CalculationStatus } from "./calculation-status.js";

export type GetCalculationExecutionResponse = {
  /** The calculation execution UUID. */
  calculationExecutionId?: string;
  /** The session ID that the calculation ran in. */
  sessionId?: string;
  /** The description of the calculation execution. */
  description?: string;
  /** The Amazon S3 location in which calculation results are stored. */
  workingDirectory?: string;
  status?: CalculationStatus;
  statistics?: CalculationStatistics;
  result?: CalculationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCalculationExecutionResponseSchema: Schema<GetCalculationExecutionResponse> =
  s.object<GetCalculationExecutionResponse>(
    {
      calculationExecutionId: s.optional(s.string()),
      sessionId: s.optional(s.string()),
      description: s.optional(s.string()),
      workingDirectory: s.optional(s.string()),
      status: s.optional(s.lazy(() => calculationStatusSchema)),
      statistics: s.optional(s.lazy(() => calculationStatisticsSchema)),
      result: s.optional(s.lazy(() => calculationResultSchema)),
      _keysMap: {
        calculationExecutionId: "CalculationExecutionId",
        sessionId: "SessionId",
        description: "Description",
        workingDirectory: "WorkingDirectory",
        status: "Status",
        statistics: "Statistics",
        result: "Result",
      },
    },
    { additionalProperties: s.json() },
  );
