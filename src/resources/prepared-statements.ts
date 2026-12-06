import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaPreparedStatementsApiSchema,
  type XAmzTargetAmazonAthenaPreparedStatementsApi,
} from "../models/xamz-target-amazon-athena-prepared-statements-api.js";
import {
  xAmzTargetCreatePreparedStatementSchema,
  type XAmzTargetCreatePreparedStatement,
} from "../models/xamz-target-create-prepared-statement.js";
import {
  xAmzTargetDeletePreparedStatementSchema,
  type XAmzTargetDeletePreparedStatement,
} from "../models/xamz-target-delete-prepared-statement.js";
import {
  xAmzTargetGetPreparedStatementSchema,
  type XAmzTargetGetPreparedStatement,
} from "../models/xamz-target-get-prepared-statement.js";
import {
  xAmzTargetListPreparedStatementsSchema,
  type XAmzTargetListPreparedStatements,
} from "../models/xamz-target-list-prepared-statements.js";
import {
  xAmzTargetUpdatePreparedStatementSchema,
  type XAmzTargetUpdatePreparedStatement,
} from "../models/xamz-target-update-prepared-statement.js";
import type { Servers } from "../servers.js";

export class PreparedStatements {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Prepared Statement
   *
   * @remarks
   * Returns the details of a single prepared statement or a list of up to 256 prepared statements
   * for the array of prepared statement names that you provide. Requires you to have access to the
   * workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved
   * for the name specified, the statement is listed in UnprocessedPreparedStatementNames.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.BatchGetPreparedStatementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetPreparedStatement(
    request: PreparedStatements.BatchGetPreparedStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.BatchGetPreparedStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetPreparedStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaPreparedStatementsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.BatchGetPreparedStatementError,
      },
      options,
    );
  }

  /**
   * Create Prepared Statement
   *
   * @remarks
   * Creates a prepared statement for use with SQL queries in Athena.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.CreatePreparedStatementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPreparedStatement(
    request: PreparedStatements.CreatePreparedStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.CreatePreparedStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePreparedStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePreparedStatementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.CreatePreparedStatementError,
      },
      options,
    );
  }

  /**
   * Delete Prepared Statement
   *
   * @remarks
   * Deletes the prepared statement with the specified name from the specified workgroup.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.DeletePreparedStatementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePreparedStatement(
    request: PreparedStatements.DeletePreparedStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.DeletePreparedStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePreparedStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePreparedStatementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.DeletePreparedStatementError,
      },
      options,
    );
  }

  /**
   * Get Prepared Statement
   *
   * @remarks
   * Retrieves the prepared statement with the specified name from the specified workgroup.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.GetPreparedStatementError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPreparedStatement(
    request: PreparedStatements.GetPreparedStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.GetPreparedStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPreparedStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPreparedStatementSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.GetPreparedStatementError,
      },
      options,
    );
  }

  /**
   * List Prepared Statements
   *
   * @remarks
   * Lists the prepared statements in the specified workgroup.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.ListPreparedStatementsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPreparedStatements(
    request: PreparedStatements.ListPreparedStatementsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.ListPreparedStatementsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPreparedStatements"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPreparedStatementsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.ListPreparedStatementsError,
      },
      options,
    );
  }

  /**
   * Update Prepared Statement
   *
   * @remarks
   * Updates a prepared statement.
   *
   * @returns Success
   *
   * @throws {@link PreparedStatements.UpdatePreparedStatementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePreparedStatement(
    request: PreparedStatements.UpdatePreparedStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PreparedStatements.UpdatePreparedStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePreparedStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePreparedStatementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PreparedStatements.UpdatePreparedStatementError,
      },
      options,
    );
  }
}

export namespace PreparedStatements {
  export type BatchGetPreparedStatementRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaPreparedStatementsApi;
  };

  export class BatchGetPreparedStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetPreparedStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePreparedStatementRequest = {
    xAmzTarget: XAmzTargetCreatePreparedStatement;
  };

  export class CreatePreparedStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePreparedStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePreparedStatementRequest = {
    xAmzTarget: XAmzTargetDeletePreparedStatement;
  };

  export class DeletePreparedStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePreparedStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPreparedStatementRequest = {
    xAmzTarget: XAmzTargetGetPreparedStatement;
  };

  export class GetPreparedStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPreparedStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPreparedStatementsRequest = {
    xAmzTarget: XAmzTargetListPreparedStatements;
  };

  export class ListPreparedStatementsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPreparedStatementsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePreparedStatementRequest = {
    xAmzTarget: XAmzTargetUpdatePreparedStatement;
  };

  export class UpdatePreparedStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePreparedStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
