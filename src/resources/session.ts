import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaSessionApiSchema,
  type XAmzTargetAmazonAthenaSessionApi,
} from "../models/xamz-target-amazon-athena-session-api.js";
import {
  xAmzTargetListSessionsSchema,
  type XAmzTargetListSessions,
} from "../models/xamz-target-list-sessions.js";
import {
  xAmzTargetStartSessionSchema,
  type XAmzTargetStartSession,
} from "../models/xamz-target-start-session.js";
import type { Servers } from "../servers.js";

export class Session {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Session
   *
   * @remarks
   * Gets the full details of a previously created session, including the session status and
   * configuration.
   *
   * @returns Success
   *
   * @throws {@link Session.GetSessionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSession(
    request: Session.GetSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Session.GetSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonAthenaSessionApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Session.GetSessionError,
      },
      options,
    );
  }

  /**
   * List Sessions
   *
   * @remarks
   * Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or
   * BUSY. Newer sessions are listed first; older sessions are listed later.
   *
   * @returns Success
   *
   * @throws {@link Session.ListSessionsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessions(
    request: Session.ListSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Session.ListSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Session.ListSessionsError,
      },
      options,
    );
  }

  /**
   * Start Session
   *
   * @remarks
   * Creates a session for running calculations within a workgroup. The session is ready when it
   * reaches an IDLE state.
   *
   * @returns Success
   *
   * @throws {@link Session.StartSessionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSession(
    request: Session.StartSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Session.StartSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Session.StartSessionError,
      },
      options,
    );
  }
}

export namespace Session {
  export type GetSessionRequestParams = {
    xAmzTarget: XAmzTargetAmazonAthenaSessionApi;
  };

  export class GetSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSessionsRequestParams = {
    xAmzTarget: XAmzTargetListSessions;
  };

  export class ListSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartSessionRequestParams = {
    xAmzTarget: XAmzTargetStartSession;
  };

  export class StartSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
