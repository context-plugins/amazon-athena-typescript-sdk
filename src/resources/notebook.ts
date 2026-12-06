import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaNotebookApiSchema,
  type XAmzTargetAmazonAthenaNotebookApi,
} from "../models/xamz-target-amazon-athena-notebook-api.js";
import {
  xAmzTargetDeleteNotebookSchema,
  type XAmzTargetDeleteNotebook,
} from "../models/xamz-target-delete-notebook.js";
import {
  xAmzTargetExportNotebookSchema,
  type XAmzTargetExportNotebook,
} from "../models/xamz-target-export-notebook.js";
import {
  xAmzTargetImportNotebookSchema,
  type XAmzTargetImportNotebook,
} from "../models/xamz-target-import-notebook.js";
import {
  xAmzTargetUpdateNotebookSchema,
  type XAmzTargetUpdateNotebook,
} from "../models/xamz-target-update-notebook.js";
import type { Servers } from "../servers.js";

export class Notebook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Notebook
   *
   * @remarks
   * Creates an empty ipynb file in the specified Apache Spark enabled workgroup. Throws an error if
   * a file in the workgroup with the same name already exists.
   *
   * @returns Success
   *
   * @throws {@link Notebook.CreateNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNotebook(
    request: Notebook.CreateNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notebook.CreateNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateNotebook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaNotebookApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notebook.CreateNotebookError,
      },
      options,
    );
  }

  /**
   * Delete Notebook
   *
   * @remarks
   * Deletes the specified notebook.
   *
   * @returns Success
   *
   * @throws {@link Notebook.DeleteNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNotebook(
    request: Notebook.DeleteNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notebook.DeleteNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNotebook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteNotebookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notebook.DeleteNotebookError,
      },
      options,
    );
  }

  /**
   * Export Notebook
   *
   * @remarks
   * Exports the specified notebook and its metadata.
   *
   * @returns Success
   *
   * @throws {@link Notebook.ExportNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportNotebook(
    request: Notebook.ExportNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notebook.ExportNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExportNotebook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetExportNotebookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notebook.ExportNotebookError,
      },
      options,
    );
  }

  /**
   * Import Notebook
   *
   * @remarks
   * Imports a single ipynb file to a Spark enabled workgroup. To import the notebook, the request
   * must specify a value for either Payload or NoteBookS3LocationUri. If neither is specified or
   * both are specified, an InvalidRequestException occurs. The maximum file size that can be
   * imported is 10 megabytes. If an ipynb file with the same name already exists in the workgroup,
   * throws an error.
   *
   * @returns Success
   *
   * @throws {@link Notebook.ImportNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importNotebook(
    request: Notebook.ImportNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notebook.ImportNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportNotebook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportNotebookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notebook.ImportNotebookError,
      },
      options,
    );
  }

  /**
   * Update Notebook
   *
   * @remarks
   * Updates the contents of a Spark notebook.
   *
   * @returns Success
   *
   * @throws {@link Notebook.UpdateNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNotebook(
    request: Notebook.UpdateNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notebook.UpdateNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateNotebook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateNotebookSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notebook.UpdateNotebookError,
      },
      options,
    );
  }
}

export namespace Notebook {
  export type CreateNotebookRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaNotebookApi;
  };

  export class CreateNotebookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateNotebookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteNotebookRequest = {
    xAmzTarget: XAmzTargetDeleteNotebook;
  };

  export class DeleteNotebookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotebookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExportNotebookRequest = {
    xAmzTarget: XAmzTargetExportNotebook;
  };

  export class ExportNotebookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExportNotebookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ImportNotebookRequest = {
    xAmzTarget: XAmzTargetImportNotebook;
  };

  export class ImportNotebookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportNotebookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNotebookRequest = {
    xAmzTarget: XAmzTargetUpdateNotebook;
  };

  export class UpdateNotebookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNotebookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
