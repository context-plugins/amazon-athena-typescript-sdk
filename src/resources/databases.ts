import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaDatabasesApiSchema,
  type XAmzTargetAmazonAthenaDatabasesApi,
} from "../models/xamz-target-amazon-athena-databases-api.js";
import {
  xAmzTargetListDatabasesSchema,
  type XAmzTargetListDatabases,
} from "../models/xamz-target-list-databases.js";
import type { Servers } from "../servers.js";

export class Databases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Database
   *
   * @remarks
   * Returns a database object for the specified database and data catalog.
   *
   * @returns Success
   *
   * @throws {@link Databases.GetDatabaseError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDatabase(
    request: Databases.GetDatabaseRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Databases.GetDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaDatabasesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Databases.GetDatabaseError,
      },
      options,
    );
  }

  /**
   * List Databases
   *
   * @remarks
   * Lists the databases in the specified data catalog.
   *
   * @returns Success
   *
   * @throws {@link Databases.ListDatabasesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatabases(
    request: Databases.ListDatabasesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Databases.ListDatabasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDatabases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDatabasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Databases.ListDatabasesError,
      },
      options,
    );
  }
}

export namespace Databases {
  export type GetDatabaseRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaDatabasesApi;
  };

  export class GetDatabaseError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDatabaseError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDatabasesRequest = {
    xAmzTarget: XAmzTargetListDatabases;
  };

  export class ListDatabasesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDatabasesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
