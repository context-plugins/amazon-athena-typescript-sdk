import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultReuseInformationSchema, type ResultReuseInformation } from "./result-reuse-information.js";

export type QueryExecutionStatistics = {
  /** The number of milliseconds that the query took to execute. */
  engineExecutionTimeInMillis?: number;
  /** The number of bytes in the data that was queried. */
  dataScannedInBytes?: number;
  /**
   * The location and file name of a data manifest file. The manifest file is saved to the Athena
   * query results location in Amazon S3. The manifest file tracks files that the query wrote to
   * Amazon S3. If the query fails, the manifest file also tracks files that the query intended to
   * write. The manifest is useful for identifying orphaned files resulting from a failed query. For
   * more information, see Working with Query Results, Output Files, and Query History in the Amazon
   * Athena User Guide.
   */
  dataManifestLocation?: string;
  /** The number of milliseconds that Athena took to run the query. */
  totalExecutionTimeInMillis?: number;
  /**
   * The number of milliseconds that the query was in your query queue waiting for resources. Note
   * that if transient errors occur, Athena might automatically add the query back to the queue.
   */
  queryQueueTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena took to preprocess the query before submitting the query
   * to the query engine.
   */
  servicePreProcessingTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena took to plan the query processing flow. This includes
   * the time spent retrieving table partitions from the data source. Note that because the query
   * engine performs the query planning, query planning time is a subset of engine processing time.
   */
  queryPlanningTimeInMillis?: number;
  /**
   * The number of milliseconds that Athena took to finalize and publish the query results after the
   * query engine finished running the query.
   */
  serviceProcessingTimeInMillis?: number;
  resultReuseInformation?: ResultReuseInformation;
  /** The number of Data Processing Units (DPUs) that Athena used to run the query. */
  dpuCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryExecutionStatisticsSchema: Schema<QueryExecutionStatistics> =
  s.object<QueryExecutionStatistics>(
    {
      engineExecutionTimeInMillis: s.optional(s.int()),
      dataScannedInBytes: s.optional(s.int()),
      dataManifestLocation: s.optional(s.string()),
      totalExecutionTimeInMillis: s.optional(s.int()),
      queryQueueTimeInMillis: s.optional(s.int()),
      servicePreProcessingTimeInMillis: s.optional(s.int()),
      queryPlanningTimeInMillis: s.optional(s.int()),
      serviceProcessingTimeInMillis: s.optional(s.int()),
      resultReuseInformation: s.optional(s.lazy(() => resultReuseInformationSchema)),
      dpuCount: s.optional(s.float64()),
      _keysMap: {
        engineExecutionTimeInMillis: "EngineExecutionTimeInMillis",
        dataScannedInBytes: "DataScannedInBytes",
        dataManifestLocation: "DataManifestLocation",
        totalExecutionTimeInMillis: "TotalExecutionTimeInMillis",
        queryQueueTimeInMillis: "QueryQueueTimeInMillis",
        servicePreProcessingTimeInMillis: "ServicePreProcessingTimeInMillis",
        queryPlanningTimeInMillis: "QueryPlanningTimeInMillis",
        serviceProcessingTimeInMillis: "ServiceProcessingTimeInMillis",
        resultReuseInformation: "ResultReuseInformation",
        dpuCount: "DpuCount",
      },
    },
    { additionalProperties: s.json() },
  );
