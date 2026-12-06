import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaOperationsApiSchema,
  type XAmzTargetAmazonAthenaOperationsApi,
} from "../models/xamz-target-amazon-athena-operations-api.js";
import {
  xAmzTargetCreatePresignedNotebookUrlSchema,
  type XAmzTargetCreatePresignedNotebookUrl,
} from "../models/xamz-target-create-presigned-notebook-url.js";
import {
  xAmzTargetGetCalculationExecutionCodeSchema,
  type XAmzTargetGetCalculationExecutionCode,
} from "../models/xamz-target-get-calculation-execution-code.js";
import {
  xAmzTargetGetCalculationExecutionStatusSchema,
  type XAmzTargetGetCalculationExecutionStatus,
} from "../models/xamz-target-get-calculation-execution-status.js";
import {
  xAmzTargetGetCapacityAssignmentConfigurationSchema,
  type XAmzTargetGetCapacityAssignmentConfiguration,
} from "../models/xamz-target-get-capacity-assignment-configuration.js";
import {
  xAmzTargetGetQueryResultsSchema,
  type XAmzTargetGetQueryResults,
} from "../models/xamz-target-get-query-results.js";
import {
  xAmzTargetGetQueryRuntimeStatisticsSchema,
  type XAmzTargetGetQueryRuntimeStatistics,
} from "../models/xamz-target-get-query-runtime-statistics.js";
import {
  xAmzTargetGetResourceDashboardSchema,
  type XAmzTargetGetResourceDashboard,
} from "../models/xamz-target-get-resource-dashboard.js";
import {
  xAmzTargetGetSessionEndpointSchema,
  type XAmzTargetGetSessionEndpoint,
} from "../models/xamz-target-get-session-endpoint.js";
import {
  xAmzTargetGetSessionStatusSchema,
  type XAmzTargetGetSessionStatus,
} from "../models/xamz-target-get-session-status.js";
import {
  xAmzTargetListApplicationDpuSizesSchema,
  type XAmzTargetListApplicationDpuSizes,
} from "../models/xamz-target-list-application-dpu-sizes.js";
import {
  xAmzTargetListEngineVersionsSchema,
  type XAmzTargetListEngineVersions,
} from "../models/xamz-target-list-engine-versions.js";
import {
  xAmzTargetListExecutorsSchema,
  type XAmzTargetListExecutors,
} from "../models/xamz-target-list-executors.js";
import {
  xAmzTargetListNotebookSessionsSchema,
  type XAmzTargetListNotebookSessions,
} from "../models/xamz-target-list-notebook-sessions.js";
import {
  xAmzTargetListSystemTableStatusesSchema,
  type XAmzTargetListSystemTableStatuses,
} from "../models/xamz-target-list-system-table-statuses.js";
import {
  xAmzTargetPutCapacityAssignmentConfigurationSchema,
  type XAmzTargetPutCapacityAssignmentConfiguration,
} from "../models/xamz-target-put-capacity-assignment-configuration.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Presigned Notebook Url
   *
   * @remarks
   * Gets an authentication token and the URL at which the notebook can be accessed. During
   * programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the
   * authentication token. For information about granting programmatic access, see Grant
   * programmatic access.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePresignedNotebookUrlError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPresignedNotebookUrl(
    request: Operations.CreatePresignedNotebookUrlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreatePresignedNotebookUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePresignedNotebookUrl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePresignedNotebookUrlSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreatePresignedNotebookUrlError,
      },
      options,
    );
  }

  /**
   * Get Calculation Execution Code
   *
   * @remarks
   * Retrieves the unencrypted code that was executed for the calculation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCalculationExecutionCodeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCalculationExecutionCode(
    request: Operations.GetCalculationExecutionCodeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCalculationExecutionCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCalculationExecutionCode"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCalculationExecutionCodeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCalculationExecutionCodeError,
      },
      options,
    );
  }

  /**
   * Get Calculation Execution Status
   *
   * @remarks
   * Gets the status of a current calculation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCalculationExecutionStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCalculationExecutionStatus(
    request: Operations.GetCalculationExecutionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCalculationExecutionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCalculationExecutionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCalculationExecutionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCalculationExecutionStatusError,
      },
      options,
    );
  }

  /**
   * Get Capacity Assignment Configuration
   *
   * @remarks
   * Gets the capacity assignment configuration for a capacity reservation, if one exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCapacityAssignmentConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityAssignmentConfiguration(
    request: Operations.GetCapacityAssignmentConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCapacityAssignmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCapacityAssignmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCapacityAssignmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCapacityAssignmentConfigurationError,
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
   * @throws {@link Operations.GetQueryResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQueryResults(
    request: Operations.GetQueryResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetQueryResultsError> {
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
        errorFactory: Operations.GetQueryResultsError,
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
   * @throws {@link Operations.GetQueryRuntimeStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQueryRuntimeStatistics(
    request: Operations.GetQueryRuntimeStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetQueryRuntimeStatisticsError> {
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
        errorFactory: Operations.GetQueryRuntimeStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Resource Dashboard
   *
   * @remarks
   * Gets the Live UI/Persistence UI for a session.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourceDashboardError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceDashboard(
    request: Operations.GetResourceDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetResourceDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourceDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourceDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetResourceDashboardError,
      },
      options,
    );
  }

  /**
   * Get Session Endpoint
   *
   * @remarks
   * Gets a connection endpoint and authentication token for a given session Id.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionEndpoint(
    request: Operations.GetSessionEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSessionEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSessionEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSessionEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSessionEndpointError,
      },
      options,
    );
  }

  /**
   * Get Session Status
   *
   * @remarks
   * Gets the current status of a session.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionStatus(
    request: Operations.GetSessionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSessionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSessionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSessionStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSessionStatusError,
      },
      options,
    );
  }

  /**
   * List Application DPUSizes
   *
   * @remarks
   * Returns the supported DPU sizes for the supported application runtimes (for example, Athena
   * notebook version 1).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListApplicationDpuSizesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplicationDpuSizes(
    request: Operations.ListApplicationDpuSizesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListApplicationDpuSizesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationDPUSizes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationDpuSizesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListApplicationDpuSizesError,
      },
      options,
    );
  }

  /**
   * List Engine Versions
   *
   * @remarks
   * Returns a list of engine versions that are available to choose from, including the Auto option.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEngineVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEngineVersions(
    request: Operations.ListEngineVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEngineVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEngineVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEngineVersionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEngineVersionsError,
      },
      options,
    );
  }

  /**
   * List Executors
   *
   * @remarks
   * Lists, in descending order, the executors that joined a session. Newer executors are listed
   * first; older executors are listed later. The result can be optionally filtered by state.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExecutorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExecutors(
    request: Operations.ListExecutorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListExecutorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListExecutors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExecutorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListExecutorsError,
      },
      options,
    );
  }

  /**
   * List Notebook Sessions
   *
   * @remarks
   * Lists, in descending order, the sessions that have been created in a notebook that are in an
   * active state like CREATING, CREATED, IDLE or BUSY. Newer sessions are listed first; older
   * sessions are listed later.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListNotebookSessionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotebookSessions(
    request: Operations.ListNotebookSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListNotebookSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListNotebookSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNotebookSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListNotebookSessionsError,
      },
      options,
    );
  }

  /**
   * List System Table Statuses
   *
   * @remarks
   * Lists the system tables that the account-level configuration activates, along with whether each
   * is currently enabled. Because system tables are enabled at the account level, every entry
   * reflects the same account-wide state.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSystemTableStatusesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSystemTableStatuses(
    request: Operations.ListSystemTableStatusesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListSystemTableStatusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSystemTableStatuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSystemTableStatusesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListSystemTableStatusesError,
      },
      options,
    );
  }

  /**
   * Put Capacity Assignment Configuration
   *
   * @remarks
   * Puts a new capacity assignment configuration for a specified capacity reservation. If a
   * capacity assignment configuration already exists for the capacity reservation, replaces the
   * existing capacity assignment configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutCapacityAssignmentConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCapacityAssignmentConfiguration(
    request: Operations.PutCapacityAssignmentConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutCapacityAssignmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutCapacityAssignmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutCapacityAssignmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutCapacityAssignmentConfigurationError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource.
   * Each tag consists of a key and an optional value, both of which you define. For example, you
   * can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by
   * purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search
   * and filter the resources in your account. For best practices, see Tagging Best Practices. Tag
   * keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8
   * Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following
   * characters: + - = . _ : / \@. Tag keys and values are case-sensitive. Tag keys must be unique
   * per resource. If you specify more than one tag, separate them by commas.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Terminate Session
   *
   * @remarks
   * Terminates an active session. A TerminateSession call on a session that is already inactive
   * (for example, in a FAILED, TERMINATED or TERMINATING state) succeeds but has no effect.
   * Calculations running in the session when TerminateSession is called are forcefully stopped, but
   * may display as FAILED instead of STOPPED.
   *
   * @returns Success
   *
   * @throws {@link Operations.TerminateSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateSession(
    request: Operations.TerminateSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TerminateSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TerminateSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TerminateSessionError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from an Athena resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreatePresignedNotebookUrlRequestParams = {
    xAmzTarget: XAmzTargetCreatePresignedNotebookUrl;
  };

  export class CreatePresignedNotebookUrlError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePresignedNotebookUrlError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCalculationExecutionCodeRequestParams = {
    xAmzTarget: XAmzTargetGetCalculationExecutionCode;
  };

  export class GetCalculationExecutionCodeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCalculationExecutionCodeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCalculationExecutionStatusRequestParams = {
    xAmzTarget: XAmzTargetGetCalculationExecutionStatus;
  };

  export class GetCalculationExecutionStatusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCalculationExecutionStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCapacityAssignmentConfigurationRequest = {
    xAmzTarget: XAmzTargetGetCapacityAssignmentConfiguration;
  };

  export class GetCapacityAssignmentConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCapacityAssignmentConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryResultsRequest = {
    xAmzTarget: XAmzTargetGetQueryResults;
  };

  export class GetQueryResultsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResultsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryRuntimeStatisticsRequest = {
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics;
  };

  export class GetQueryRuntimeStatisticsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryRuntimeStatisticsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceDashboardRequestParams = {
    xAmzTarget: XAmzTargetGetResourceDashboard;
  };

  export class GetResourceDashboardError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceDashboardError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSessionEndpointRequestParams = {
    xAmzTarget: XAmzTargetGetSessionEndpoint;
  };

  export class GetSessionEndpointError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSessionStatusRequestParams = {
    xAmzTarget: XAmzTargetGetSessionStatus;
  };

  export class GetSessionStatusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationDpuSizesRequest = {
    xAmzTarget: XAmzTargetListApplicationDpuSizes;
  };

  export class ListApplicationDpuSizesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationDpuSizesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEngineVersionsRequest = {
    xAmzTarget: XAmzTargetListEngineVersions;
  };

  export class ListEngineVersionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEngineVersionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExecutorsRequestParams = {
    xAmzTarget: XAmzTargetListExecutors;
  };

  export class ListExecutorsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListExecutorsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListNotebookSessionsRequestParams = {
    xAmzTarget: XAmzTargetListNotebookSessions;
  };

  export class ListNotebookSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNotebookSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSystemTableStatusesRequest = {
    xAmzTarget: XAmzTargetListSystemTableStatuses;
  };

  export class ListSystemTableStatusesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSystemTableStatusesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutCapacityAssignmentConfigurationRequest = {
    xAmzTarget: XAmzTargetPutCapacityAssignmentConfiguration;
  };

  export class PutCapacityAssignmentConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutCapacityAssignmentConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TerminateSessionRequestParams = {
    xAmzTarget: XAmzTargetAmazonAthenaOperationsApi;
  };

  export class TerminateSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TerminateSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
