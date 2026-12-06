import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaWorkGroupsApiSchema,
  type XAmzTargetAmazonAthenaWorkGroupsApi,
} from "../models/xamz-target-amazon-athena-work-groups-api.js";
import {
  xAmzTargetDeleteWorkGroupSchema,
  type XAmzTargetDeleteWorkGroup,
} from "../models/xamz-target-delete-work-group.js";
import {
  xAmzTargetGetWorkGroupSchema,
  type XAmzTargetGetWorkGroup,
} from "../models/xamz-target-get-work-group.js";
import {
  xAmzTargetListWorkGroupsSchema,
  type XAmzTargetListWorkGroups,
} from "../models/xamz-target-list-work-groups.js";
import {
  xAmzTargetUpdateWorkGroupSchema,
  type XAmzTargetUpdateWorkGroup,
} from "../models/xamz-target-update-work-group.js";
import type { Servers } from "../servers.js";

export class WorkGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Work Group
   *
   * @remarks
   * Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled
   * workgroup or an Athena SQL workgroup.
   *
   * @returns Success
   *
   * @throws {@link WorkGroups.CreateWorkGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWorkGroup(
    request: WorkGroups.CreateWorkGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkGroups.CreateWorkGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateWorkGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaWorkGroupsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkGroups.CreateWorkGroupError,
      },
      options,
    );
  }

  /**
   * Delete Work Group
   *
   * @remarks
   * Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.
   *
   * @returns Success
   *
   * @throws {@link WorkGroups.DeleteWorkGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWorkGroup(
    request: WorkGroups.DeleteWorkGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkGroups.DeleteWorkGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteWorkGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteWorkGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkGroups.DeleteWorkGroupError,
      },
      options,
    );
  }

  /**
   * Get Work Group
   *
   * @remarks
   * Returns information about the workgroup with the specified name.
   *
   * @returns Success
   *
   * @throws {@link WorkGroups.GetWorkGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkGroup(
    request: WorkGroups.GetWorkGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkGroups.GetWorkGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetWorkGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetWorkGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkGroups.GetWorkGroupError,
      },
      options,
    );
  }

  /**
   * List Work Groups
   *
   * @remarks
   * Lists available workgroups for the account.
   *
   * @returns Success
   *
   * @throws {@link WorkGroups.ListWorkGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWorkGroups(
    request: WorkGroups.ListWorkGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkGroups.ListWorkGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListWorkGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListWorkGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkGroups.ListWorkGroupsError,
      },
      options,
    );
  }

  /**
   * Update Work Group
   *
   * @remarks
   * Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only
   * ConfigurationUpdates can be specified.
   *
   * @returns Success
   *
   * @throws {@link WorkGroups.UpdateWorkGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkGroup(
    request: WorkGroups.UpdateWorkGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkGroups.UpdateWorkGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateWorkGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateWorkGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkGroups.UpdateWorkGroupError,
      },
      options,
    );
  }
}

export namespace WorkGroups {
  export type CreateWorkGroupRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaWorkGroupsApi;
  };

  export class CreateWorkGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteWorkGroupRequest = {
    xAmzTarget: XAmzTargetDeleteWorkGroup;
  };

  export class DeleteWorkGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetWorkGroupRequest = {
    xAmzTarget: XAmzTargetGetWorkGroup;
  };

  export class GetWorkGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListWorkGroupsRequest = {
    xAmzTarget: XAmzTargetListWorkGroups;
  };

  export class ListWorkGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateWorkGroupRequest = {
    xAmzTarget: XAmzTargetUpdateWorkGroup;
  };

  export class UpdateWorkGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
