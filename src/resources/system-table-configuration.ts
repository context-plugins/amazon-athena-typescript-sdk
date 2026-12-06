import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaSystemTableConfigurationApiSchema,
  type XAmzTargetAmazonAthenaSystemTableConfigurationApi,
} from "../models/xamz-target-amazon-athena-system-table-configuration-api.js";
import {
  xAmzTargetDeleteSystemTableConfigurationSchema,
  type XAmzTargetDeleteSystemTableConfiguration,
} from "../models/xamz-target-delete-system-table-configuration.js";
import {
  xAmzTargetGetSystemTableConfigurationSchema,
  type XAmzTargetGetSystemTableConfiguration,
} from "../models/xamz-target-get-system-table-configuration.js";
import {
  xAmzTargetUpdateSystemTableConfigurationSchema,
  type XAmzTargetUpdateSystemTableConfiguration,
} from "../models/xamz-target-update-system-table-configuration.js";
import type { Servers } from "../servers.js";

export class SystemTableConfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create System Table Configuration
   *
   * @remarks
   * Enables system tables for the current account. System tables are enabled or disabled for the
   * entire account: creating this configuration enables them. If a configuration already exists,
   * use UpdateSystemTableConfiguration to update it.
   *
   * @returns Success
   *
   * @throws {@link SystemTableConfiguration.CreateSystemTableConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSystemTableConfiguration(
    request: SystemTableConfiguration.CreateSystemTableConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SystemTableConfiguration.CreateSystemTableConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateSystemTableConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaSystemTableConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SystemTableConfiguration.CreateSystemTableConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete System Table Configuration
   *
   * @remarks
   * Disables system tables for the current account by deleting the account-level configuration. If
   * the configuration doesn't exist, the operation succeeds without making any changes. The system
   * table and previously published data are left intact.
   *
   * @returns Success
   *
   * @throws {@link SystemTableConfiguration.DeleteSystemTableConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSystemTableConfiguration(
    request: SystemTableConfiguration.DeleteSystemTableConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SystemTableConfiguration.DeleteSystemTableConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSystemTableConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteSystemTableConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SystemTableConfiguration.DeleteSystemTableConfigurationError,
      },
      options,
    );
  }

  /**
   * Get System Table Configuration
   *
   * @remarks
   * Returns the account-level system tables configuration. Fails with a ResourceNotFoundException
   * if system tables are not enabled for the account.
   *
   * @returns Success
   *
   * @throws {@link SystemTableConfiguration.GetSystemTableConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSystemTableConfiguration(
    request: SystemTableConfiguration.GetSystemTableConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SystemTableConfiguration.GetSystemTableConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSystemTableConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSystemTableConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SystemTableConfiguration.GetSystemTableConfigurationError,
      },
      options,
    );
  }

  /**
   * Update System Table Configuration
   *
   * @remarks
   * Updates the account-level system tables configuration. If no configuration exists, use
   * CreateSystemTableConfiguration to create one. Fields that you omit retain their current values.
   *
   * @returns Success
   *
   * @throws {@link SystemTableConfiguration.UpdateSystemTableConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSystemTableConfiguration(
    request: SystemTableConfiguration.UpdateSystemTableConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SystemTableConfiguration.UpdateSystemTableConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSystemTableConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateSystemTableConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SystemTableConfiguration.UpdateSystemTableConfigurationError,
      },
      options,
    );
  }
}

export namespace SystemTableConfiguration {
  export type CreateSystemTableConfigurationRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaSystemTableConfigurationApi;
  };

  export class CreateSystemTableConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSystemTableConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSystemTableConfigurationRequest = {
    xAmzTarget: XAmzTargetDeleteSystemTableConfiguration;
  };

  export class DeleteSystemTableConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSystemTableConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSystemTableConfigurationRequest = {
    xAmzTarget: XAmzTargetGetSystemTableConfiguration;
  };

  export class GetSystemTableConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSystemTableConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSystemTableConfigurationRequest = {
    xAmzTarget: XAmzTargetUpdateSystemTableConfiguration;
  };

  export class UpdateSystemTableConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSystemTableConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
