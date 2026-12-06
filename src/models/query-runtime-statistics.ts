import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryRuntimeStatisticsRowsSchema,
  type QueryRuntimeStatisticsRows,
} from "./query-runtime-statistics-rows.js";
import {
  queryRuntimeStatisticsTimelineSchema,
  type QueryRuntimeStatisticsTimeline,
} from "./query-runtime-statistics-timeline.js";
import { queryStageSchema, type QueryStage } from "./query-stage.js";

export type QueryRuntimeStatistics = {
  timeline?: QueryRuntimeStatisticsTimeline;
  rows?: QueryRuntimeStatisticsRows;
  outputStage?: QueryStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryRuntimeStatisticsSchema: Schema<QueryRuntimeStatistics> = s.object<QueryRuntimeStatistics>(
  {
    timeline: s.optional(s.lazy(() => queryRuntimeStatisticsTimelineSchema)),
    rows: s.optional(s.lazy(() => queryRuntimeStatisticsRowsSchema)),
    outputStage: s.optional(s.lazy(() => queryStageSchema)),
    _keysMap: {
      timeline: "Timeline",
      rows: "Rows",
      outputStage: "OutputStage",
    },
  },
  { additionalProperties: s.json() },
);
