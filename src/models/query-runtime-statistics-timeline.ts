import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryRuntimeStatisticsTimeline = {
  /**
   * The number of milliseconds that the query was in your query queue waiting for resources. Note
   * that if transient errors occur, Athena might automatically add the query back to the queue.
   */
  queryQueueTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena spends on preprocessing before it submits the query to
   * the engine.
   */
  servicePreProcessingTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena took to plan the query processing flow. This includes
   * the time spent retrieving table partitions from the data source. Note that because the query
   * engine performs the query planning, query planning time is a subset of engine processing time.
   */
  queryPlanningTimeInMillis?: number;
  /** The number of milliseconds that the query took to execute. */
  engineExecutionTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena took to finalize and publish the query results after the
   * query engine finished running the query.
   */
  serviceProcessingTimeInMillis?: number;
  /** The number of milliseconds that Athena took to run the query. */
  totalExecutionTimeInMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryRuntimeStatisticsTimelineSchema: Schema<QueryRuntimeStatisticsTimeline> =
  s.object<QueryRuntimeStatisticsTimeline>(
    {
      queryQueueTimeInMillis: s.optional(s.int()),
      servicePreProcessingTimeInMillis: s.optional(s.int()),
      queryPlanningTimeInMillis: s.optional(s.int()),
      engineExecutionTimeInMillis: s.optional(s.int()),
      serviceProcessingTimeInMillis: s.optional(s.int()),
      totalExecutionTimeInMillis: s.optional(s.int()),
      _keysMap: {
        queryQueueTimeInMillis: "QueryQueueTimeInMillis",
        servicePreProcessingTimeInMillis: "ServicePreProcessingTimeInMillis",
        queryPlanningTimeInMillis: "QueryPlanningTimeInMillis",
        engineExecutionTimeInMillis: "EngineExecutionTimeInMillis",
        serviceProcessingTimeInMillis: "ServiceProcessingTimeInMillis",
        totalExecutionTimeInMillis: "TotalExecutionTimeInMillis",
      },
    },
    { additionalProperties: s.json() },
  );
