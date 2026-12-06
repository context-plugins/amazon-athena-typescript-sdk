import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaDataCatalogsApiSchema,
  type XAmzTargetAmazonAthenaDataCatalogsApi,
} from "../models/xamz-target-amazon-athena-data-catalogs-api.js";
import {
  xAmzTargetDeleteDataCatalogSchema,
  type XAmzTargetDeleteDataCatalog,
} from "../models/xamz-target-delete-data-catalog.js";
import {
  xAmzTargetGetDataCatalogSchema,
  type XAmzTargetGetDataCatalog,
} from "../models/xamz-target-get-data-catalog.js";
import {
  xAmzTargetListDataCatalogsSchema,
  type XAmzTargetListDataCatalogs,
} from "../models/xamz-target-list-data-catalogs.js";
import {
  xAmzTargetUpdateDataCatalogSchema,
  type XAmzTargetUpdateDataCatalog,
} from "../models/xamz-target-update-data-catalog.js";
import type { Servers } from "../servers.js";

export class DataCatalogs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Catalog
   *
   * @remarks
   * Creates (registers) a data catalog with the specified name and properties. Catalogs created are
   * visible to all users of the same Amazon Web Services account. For a FEDERATED catalog, this API
   * operation creates the following resources. CFN Stack Name with a maximum length of 128
   * characters and prefix athenafederatedcatalog-CATALOG_NAME_SANITIZED with length 23 characters.
   * Lambda Function Name with a maximum length of 64 characters and prefix
   * athenafederatedcatalog_CATALOG_NAME_SANITIZED with length 23 characters. Glue Connection Name
   * with a maximum length of 255 characters and a prefix
   * athenafederatedcatalog_CATALOG_NAME_SANITIZED with length 23 characters.
   *
   * @returns Success
   *
   * @throws {@link DataCatalogs.CreateDataCatalogError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataCatalog(
    request: DataCatalogs.CreateDataCatalogRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataCatalogs.CreateDataCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDataCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaDataCatalogsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataCatalogs.CreateDataCatalogError,
      },
      options,
    );
  }

  /**
   * Delete Data Catalog
   *
   * @remarks
   * Deletes a data catalog.
   *
   * @returns Success
   *
   * @throws {@link DataCatalogs.DeleteDataCatalogError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataCatalog(
    request: DataCatalogs.DeleteDataCatalogRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataCatalogs.DeleteDataCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDataCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDataCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataCatalogs.DeleteDataCatalogError,
      },
      options,
    );
  }

  /**
   * Get Data Catalog
   *
   * @remarks
   * Returns the specified data catalog.
   *
   * @returns Success
   *
   * @throws {@link DataCatalogs.GetDataCatalogError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataCatalog(
    request: DataCatalogs.GetDataCatalogRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataCatalogs.GetDataCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDataCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDataCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataCatalogs.GetDataCatalogError,
      },
      options,
    );
  }

  /**
   * List Data Catalogs
   *
   * @remarks
   * Lists the data catalogs in the current Amazon Web Services account. In the Athena console, data
   * catalogs are listed as "data sources" on the Data sources page under the Data source name
   * column.
   *
   * @returns Success
   *
   * @throws {@link DataCatalogs.ListDataCatalogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataCatalogs(
    request: DataCatalogs.ListDataCatalogsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataCatalogs.ListDataCatalogsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDataCatalogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDataCatalogsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataCatalogs.ListDataCatalogsError,
      },
      options,
    );
  }

  /**
   * Update Data Catalog
   *
   * @remarks
   * Updates the data catalog that has the specified name.
   *
   * @returns Success
   *
   * @throws {@link DataCatalogs.UpdateDataCatalogError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataCatalog(
    request: DataCatalogs.UpdateDataCatalogRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataCatalogs.UpdateDataCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDataCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDataCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataCatalogs.UpdateDataCatalogError,
      },
      options,
    );
  }
}

export namespace DataCatalogs {
  export type CreateDataCatalogRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaDataCatalogsApi;
  };

  export class CreateDataCatalogError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataCatalogError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDataCatalogRequest = {
    xAmzTarget: XAmzTargetDeleteDataCatalog;
  };

  export class DeleteDataCatalogError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataCatalogError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDataCatalogRequest = {
    xAmzTarget: XAmzTargetGetDataCatalog;
  };

  export class GetDataCatalogError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataCatalogError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDataCatalogsRequest = {
    xAmzTarget: XAmzTargetListDataCatalogs;
  };

  export class ListDataCatalogsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDataCatalogsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDataCatalogRequest = {
    xAmzTarget: XAmzTargetUpdateDataCatalog;
  };

  export class UpdateDataCatalogError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataCatalogError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
