import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaNamedQueriesApiSchema,
  type XAmzTargetAmazonAthenaNamedQueriesApi,
} from "../models/xamz-target-amazon-athena-named-queries-api.js";
import {
  xAmzTargetCreateNamedQuerySchema,
  type XAmzTargetCreateNamedQuery,
} from "../models/xamz-target-create-named-query.js";
import {
  xAmzTargetDeleteNamedQuerySchema,
  type XAmzTargetDeleteNamedQuery,
} from "../models/xamz-target-delete-named-query.js";
import {
  xAmzTargetGetNamedQuerySchema,
  type XAmzTargetGetNamedQuery,
} from "../models/xamz-target-get-named-query.js";
import {
  xAmzTargetListNamedQueriesSchema,
  type XAmzTargetListNamedQueries,
} from "../models/xamz-target-list-named-queries.js";
import {
  xAmzTargetUpdateNamedQuerySchema,
  type XAmzTargetUpdateNamedQuery,
} from "../models/xamz-target-update-named-query.js";
import type { Servers } from "../servers.js";

export class NamedQueries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Named Query
   *
   * @remarks
   * Returns the details of a single named query or a list of up to 50 queries, which you provide as
   * an array of query ID strings. Requires you to have access to the workgroup in which the queries
   * were saved. Use ListNamedQueriesInput to get the list of named query IDs in the specified
   * workgroup. If information could not be retrieved for a submitted query ID, information about
   * the query ID submitted is listed under UnprocessedNamedQueryId. Named queries differ from
   * executed queries. Use BatchGetQueryExecutionInput to get details about each unique query
   * execution, and ListQueryExecutionsInput to get a list of query execution IDs.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.BatchGetNamedQueryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetNamedQuery(
    request: NamedQueries.BatchGetNamedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.BatchGetNamedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetNamedQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaNamedQueriesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.BatchGetNamedQueryError,
      },
      options,
    );
  }

  /**
   * Create Named Query
   *
   * @remarks
   * Creates a named query in the specified workgroup. Requires that you have access to the
   * workgroup.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.CreateNamedQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNamedQuery(
    request: NamedQueries.CreateNamedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.CreateNamedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateNamedQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateNamedQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.CreateNamedQueryError,
      },
      options,
    );
  }

  /**
   * Delete Named Query
   *
   * @remarks
   * Deletes the named query if you have access to the workgroup in which the query was saved.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.DeleteNamedQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNamedQuery(
    request: NamedQueries.DeleteNamedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.DeleteNamedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNamedQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteNamedQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.DeleteNamedQueryError,
      },
      options,
    );
  }

  /**
   * Get Named Query
   *
   * @remarks
   * Returns information about a single query. Requires that you have access to the workgroup in
   * which the query was saved.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.GetNamedQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNamedQuery(
    request: NamedQueries.GetNamedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.GetNamedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetNamedQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetNamedQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.GetNamedQueryError,
      },
      options,
    );
  }

  /**
   * List Named Queries
   *
   * @remarks
   * Provides a list of available query IDs only for queries saved in the specified workgroup.
   * Requires that you have access to the specified workgroup. If a workgroup is not specified,
   * lists the saved queries for the primary workgroup.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.ListNamedQueriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNamedQueries(
    request: NamedQueries.ListNamedQueriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.ListNamedQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListNamedQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNamedQueriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.ListNamedQueriesError,
      },
      options,
    );
  }

  /**
   * Update Named Query
   *
   * @remarks
   * Updates a NamedQuery object. The database or workgroup cannot be updated.
   *
   * @returns Success
   *
   * @throws {@link NamedQueries.UpdateNamedQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNamedQuery(
    request: NamedQueries.UpdateNamedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NamedQueries.UpdateNamedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateNamedQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateNamedQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NamedQueries.UpdateNamedQueryError,
      },
      options,
    );
  }
}

export namespace NamedQueries {
  export type BatchGetNamedQueryRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaNamedQueriesApi;
  };

  export class BatchGetNamedQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetNamedQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateNamedQueryRequest = {
    xAmzTarget: XAmzTargetCreateNamedQuery;
  };

  export class CreateNamedQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateNamedQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteNamedQueryRequest = {
    xAmzTarget: XAmzTargetDeleteNamedQuery;
  };

  export class DeleteNamedQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNamedQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetNamedQueryRequest = {
    xAmzTarget: XAmzTargetGetNamedQuery;
  };

  export class GetNamedQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetNamedQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListNamedQueriesRequest = {
    xAmzTarget: XAmzTargetListNamedQueries;
  };

  export class ListNamedQueriesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNamedQueriesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNamedQueryRequest = {
    xAmzTarget: XAmzTargetUpdateNamedQuery;
  };

  export class UpdateNamedQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNamedQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
