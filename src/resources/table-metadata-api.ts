import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaTableMetadataApiSchema,
  type XAmzTargetAmazonAthenaTableMetadataApi,
} from "../models/xamz-target-amazon-athena-table-metadata-api.js";
import {
  xAmzTargetListTableMetadataSchema,
  type XAmzTargetListTableMetadata,
} from "../models/xamz-target-list-table-metadata.js";
import type { Servers } from "../servers.js";

export class TableMetadataApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Table Metadata
   *
   * @remarks
   * Returns table metadata for the specified catalog, database, and table.
   *
   * @returns Success
   *
   * @throws {@link TableMetadataApi.GetTableMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTableMetadata(
    request: TableMetadataApi.GetTableMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TableMetadataApi.GetTableMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTableMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaTableMetadataApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TableMetadataApi.GetTableMetadataError,
      },
      options,
    );
  }

  /**
   * List Table Metadata
   *
   * @remarks
   * Lists the metadata for the tables in the specified data catalog database.
   *
   * @returns Success
   *
   * @throws {@link TableMetadataApi.ListTableMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTableMetadata(
    request: TableMetadataApi.ListTableMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TableMetadataApi.ListTableMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTableMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTableMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TableMetadataApi.ListTableMetadataError,
      },
      options,
    );
  }
}

export namespace TableMetadataApi {
  export type GetTableMetadataRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaTableMetadataApi;
  };

  export class GetTableMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTableMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTableMetadataRequest = {
    xAmzTarget: XAmzTargetListTableMetadata;
  };

  export class ListTableMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTableMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
