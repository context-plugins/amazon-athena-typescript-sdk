import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryRuntimeStatisticsSchema, type QueryRuntimeStatistics } from "./query-runtime-statistics.js";

export type GetQueryRuntimeStatisticsOutput = {
  queryRuntimeStatistics?: QueryRuntimeStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryRuntimeStatisticsOutputSchema: Schema<GetQueryRuntimeStatisticsOutput> =
  s.object<GetQueryRuntimeStatisticsOutput>(
    {
      queryRuntimeStatistics: s.optional(s.lazy(() => queryRuntimeStatisticsSchema)),
      _keysMap: {
        queryRuntimeStatistics: "QueryRuntimeStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
