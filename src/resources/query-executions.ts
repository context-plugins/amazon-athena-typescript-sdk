import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaQueryExecutionsApiSchema,
  type XAmzTargetAmazonAthenaQueryExecutionsApi,
} from "../models/xamz-target-amazon-athena-query-executions-api.js";
import {
  xAmzTargetGetQueryExecutionSchema,
  type XAmzTargetGetQueryExecution,
} from "../models/xamz-target-get-query-execution.js";
import {
  xAmzTargetGetQueryResultsSchema,
  type XAmzTargetGetQueryResults,
} from "../models/xamz-target-get-query-results.js";
import {
  xAmzTargetGetQueryRuntimeStatisticsSchema,
  type XAmzTargetGetQueryRuntimeStatistics,
} from "../models/xamz-target-get-query-runtime-statistics.js";
import {
  xAmzTargetListQueryExecutionsSchema,
  type XAmzTargetListQueryExecutions,
} from "../models/xamz-target-list-query-executions.js";
import {
  xAmzTargetStartQueryExecutionSchema,
  type XAmzTargetStartQueryExecution,
} from "../models/xamz-target-start-query-execution.js";
import {
  xAmzTargetStopQueryExecutionSchema,
  type XAmzTargetStopQueryExecution,
} from "../models/xamz-target-stop-query-execution.js";
import type { Servers } from "../servers.js";

export class QueryExecutions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Query Execution
   *
   * @remarks
   * Returns the details of a single query execution or a list of up to 50 query executions, which
   * you provide as an array of query execution ID strings. Requires you to have access to the
   * workgroup in which the queries ran. To get a list of query execution IDs, use
   * ListQueryExecutionsInput$WorkGroup. Query executions differ from named (saved) queries. Use
   * BatchGetNamedQueryInput to get details about named queries.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.BatchGetQueryExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetQueryExecution(
    request: QueryExecutions.BatchGetQueryExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.BatchGetQueryExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetQueryExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaQueryExecutionsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.BatchGetQueryExecutionError,
      },
      options,
    );
  }

  /**
   * Get Query Execution
   *
   * @remarks
   * Returns information about a single execution of a query if you have access to the workgroup in
   * which the query ran. Each time a query executes, information about the query execution is saved
   * with a unique ID.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.GetQueryExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQueryExecution(
    request: QueryExecutions.GetQueryExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.GetQueryExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQueryExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetQueryExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.GetQueryExecutionError,
      },
      options,
    );
  }

  /**
   * Get Query Results
   *
   * @remarks
   * Streams the results of a single query execution specified by QueryExecutionId from the Athena
   * query results location in Amazon S3. For more information, see Working with query results,
   * recent queries, and output files in the Amazon Athena User Guide. This request does not execute
   * the query but returns results. Use StartQueryExecution to run a query. To stream query results
   * successfully, the IAM principal with permission to call GetQueryResults also must have
   * permissions to the Amazon S3 GetObject action for the Athena query results location. IAM
   * principals with permission to the Amazon S3 GetObject action for the query results location are
   * able to retrieve query results from Amazon S3 even if permission to the GetQueryResults action
   * is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena
   * query location are denied.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.GetQueryResults2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQueryResults2(
    request: QueryExecutions.GetQueryResults2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.GetQueryResults2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQueryResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetQueryResultsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.GetQueryResults2Error,
      },
      options,
    );
  }

  /**
   * Get Query Runtime Statistics
   *
   * @remarks
   * Returns query execution runtime statistics related to a single execution of a query if you have
   * access to the workgroup in which the query ran. Statistics from the Timeline section of the
   * response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED
   * state. The remaining non-timeline statistics in the response (like stage-level input and output
   * row count and data size) are updated asynchronously and may not be available immediately after
   * a query completes or, in some cases, may not be returned. The non-timeline statistics are also
   * not included when a query has row-level filters defined in Lake Formation.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.GetQueryRuntimeStatistics2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQueryRuntimeStatistics2(
    request: QueryExecutions.GetQueryRuntimeStatistics2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.GetQueryRuntimeStatistics2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQueryRuntimeStatistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetQueryRuntimeStatisticsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.GetQueryRuntimeStatistics2Error,
      },
      options,
    );
  }

  /**
   * List Query Executions
   *
   * @remarks
   * Provides a list of available query execution IDs for the queries in the specified workgroup.
   * Athena keeps a query history for 45 days. If a workgroup is not specified, returns a list of
   * query execution IDs for the primary workgroup. Requires you to have access to the workgroup in
   * which the queries ran.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.ListQueryExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQueryExecutions(
    request: QueryExecutions.ListQueryExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.ListQueryExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListQueryExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListQueryExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.ListQueryExecutionsError,
      },
      options,
    );
  }

  /**
   * Start Query Execution
   *
   * @remarks
   * Runs the SQL query statements contained in the Query. Requires you to have access to the
   * workgroup in which the query ran. Running queries against an external catalog requires
   * GetDataCatalog permission to the catalog. For code samples using the Amazon Web Services SDK
   * for Java, see Examples and Code Samples in the Amazon Athena User Guide.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.StartQueryExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startQueryExecution(
    request: QueryExecutions.StartQueryExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.StartQueryExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartQueryExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartQueryExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.StartQueryExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Query Execution
   *
   * @remarks
   * Stops a query execution. Requires you to have access to the workgroup in which the query ran.
   *
   * @returns Success
   *
   * @throws {@link QueryExecutions.StopQueryExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopQueryExecution(
    request: QueryExecutions.StopQueryExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryExecutions.StopQueryExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopQueryExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopQueryExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryExecutions.StopQueryExecutionError,
      },
      options,
    );
  }
}

export namespace QueryExecutions {
  export type BatchGetQueryExecutionRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaQueryExecutionsApi;
  };

  export class BatchGetQueryExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetQueryExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryExecutionRequest = {
    xAmzTarget: XAmzTargetGetQueryExecution;
  };

  export class GetQueryExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryResults2Request = {
    xAmzTarget: XAmzTargetGetQueryResults;
  };

  export class GetQueryResults2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResults2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryRuntimeStatistics2Request = {
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics;
  };

  export class GetQueryRuntimeStatistics2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryRuntimeStatistics2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListQueryExecutionsRequest = {
    xAmzTarget: XAmzTargetListQueryExecutions;
  };

  export class ListQueryExecutionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListQueryExecutionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartQueryExecutionRequest = {
    xAmzTarget: XAmzTargetStartQueryExecution;
  };

  export class StartQueryExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopQueryExecutionRequest = {
    xAmzTarget: XAmzTargetStopQueryExecution;
  };

  export class StopQueryExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopQueryExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
