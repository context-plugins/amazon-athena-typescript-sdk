import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaNotebookMetadataApiSchema,
  type XAmzTargetAmazonAthenaNotebookMetadataApi,
} from "../models/xamz-target-amazon-athena-notebook-metadata-api.js";
import {
  xAmzTargetListNotebookMetadataSchema,
  type XAmzTargetListNotebookMetadata,
} from "../models/xamz-target-list-notebook-metadata.js";
import {
  xAmzTargetUpdateNotebookMetadataSchema,
  type XAmzTargetUpdateNotebookMetadata,
} from "../models/xamz-target-update-notebook-metadata.js";
import type { Servers } from "../servers.js";

export class NotebookMetadataApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Notebook Metadata
   *
   * @remarks
   * Retrieves notebook metadata for the specified notebook ID.
   *
   * @returns Success
   *
   * @throws {@link NotebookMetadataApi.GetNotebookMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNotebookMetadata(
    request: NotebookMetadataApi.GetNotebookMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookMetadataApi.GetNotebookMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetNotebookMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaNotebookMetadataApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookMetadataApi.GetNotebookMetadataError,
      },
      options,
    );
  }

  /**
   * List Notebook Metadata
   *
   * @remarks
   * Displays the notebook files for the specified workgroup in paginated format.
   *
   * @returns Success
   *
   * @throws {@link NotebookMetadataApi.ListNotebookMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotebookMetadata(
    request: NotebookMetadataApi.ListNotebookMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookMetadataApi.ListNotebookMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListNotebookMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNotebookMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookMetadataApi.ListNotebookMetadataError,
      },
      options,
    );
  }

  /**
   * Update Notebook Metadata
   *
   * @remarks
   * Updates the metadata for a notebook.
   *
   * @returns Success
   *
   * @throws {@link NotebookMetadataApi.UpdateNotebookMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNotebookMetadata(
    request: NotebookMetadataApi.UpdateNotebookMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookMetadataApi.UpdateNotebookMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateNotebookMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateNotebookMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookMetadataApi.UpdateNotebookMetadataError,
      },
      options,
    );
  }
}

export namespace NotebookMetadataApi {
  export type GetNotebookMetadataRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaNotebookMetadataApi;
  };

  export class GetNotebookMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetNotebookMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListNotebookMetadataRequest = {
    xAmzTarget: XAmzTargetListNotebookMetadata;
  };

  export class ListNotebookMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNotebookMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNotebookMetadataRequest = {
    xAmzTarget: XAmzTargetUpdateNotebookMetadata;
  };

  export class UpdateNotebookMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNotebookMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
