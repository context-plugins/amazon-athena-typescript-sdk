import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";
import {
  managedQueryResultsConfigurationSchema,
  type ManagedQueryResultsConfiguration,
} from "./managed-query-results-configuration.js";
import { queryExecutionContextSchema, type QueryExecutionContext } from "./query-execution-context.js";
import {
  queryExecutionStatisticsSchema,
  type QueryExecutionStatistics,
} from "./query-execution-statistics.js";
import { queryExecutionStatusSchema, type QueryExecutionStatus } from "./query-execution-status.js";
import {
  queryResultsS3AccessGrantsConfigurationSchema,
  type QueryResultsS3AccessGrantsConfiguration,
} from "./query-results-s3-access-grants-configuration.js";
import { resultConfigurationSchema, type ResultConfiguration } from "./result-configuration.js";
import {
  resultReuseConfigurationSchema,
  type ResultReuseConfiguration,
} from "./result-reuse-configuration.js";
import { statementTypeSchema, type StatementType } from "./statement-type.js";

export type QueryExecution = {
  /** The unique identifier for each query execution. */
  queryExecutionId?: string;
  /** The SQL query statements which the query execution ran. */
  query?: string;
  /**
   * The type of query statement that was run. DDL indicates DDL query statements. DML indicates DML
   * (Data Manipulation Language) query statements, such as CREATE TABLE AS SELECT. UTILITY
   * indicates query statements other than DDL and DML, such as SHOW CREATE TABLE, EXPLAIN,
   * DESCRIBE, or SHOW TABLES.
   */
  statementType?: StatementType;
  managedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  resultConfiguration?: ResultConfiguration;
  resultReuseConfiguration?: ResultReuseConfiguration;
  queryExecutionContext?: QueryExecutionContext;
  status?: QueryExecutionStatus;
  statistics?: QueryExecutionStatistics;
  /** The name of the workgroup in which the query ran. */
  workGroup?: string;
  engineVersion?: EngineVersion;
  /**
   * A list of values for the parameters in a query. The values are applied sequentially to the
   * parameters in the query in the order in which the parameters occur. The list of parameters is
   * not returned in the response.
   */
  executionParameters?: string[];
  /** The kind of query statement that was run. */
  substatementType?: string;
  queryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryExecutionSchema: Schema<QueryExecution> = s.object<QueryExecution>(
  {
    queryExecutionId: s.optional(s.string()),
    query: s.optional(s.string()),
    statementType: s.optional(s.lazy(() => statementTypeSchema)),
    managedQueryResultsConfiguration: s.optional(s.lazy(() => managedQueryResultsConfigurationSchema)),
    resultConfiguration: s.optional(s.lazy(() => resultConfigurationSchema)),
    resultReuseConfiguration: s.optional(s.lazy(() => resultReuseConfigurationSchema)),
    queryExecutionContext: s.optional(s.lazy(() => queryExecutionContextSchema)),
    status: s.optional(s.lazy(() => queryExecutionStatusSchema)),
    statistics: s.optional(s.lazy(() => queryExecutionStatisticsSchema)),
    workGroup: s.optional(s.string()),
    engineVersion: s.optional(s.lazy(() => engineVersionSchema)),
    executionParameters: s.optional(s.array(s.string())),
    substatementType: s.optional(s.string()),
    queryResultsS3AccessGrantsConfiguration: s.optional(
      s.lazy(() => queryResultsS3AccessGrantsConfigurationSchema),
    ),
    _keysMap: {
      queryExecutionId: "QueryExecutionId",
      query: "Query",
      statementType: "StatementType",
      managedQueryResultsConfiguration: "ManagedQueryResultsConfiguration",
      resultConfiguration: "ResultConfiguration",
      resultReuseConfiguration: "ResultReuseConfiguration",
      queryExecutionContext: "QueryExecutionContext",
      status: "Status",
      statistics: "Statistics",
      workGroup: "WorkGroup",
      engineVersion: "EngineVersion",
      executionParameters: "ExecutionParameters",
      substatementType: "SubstatementType",
      queryResultsS3AccessGrantsConfiguration: "QueryResultsS3AccessGrantsConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
