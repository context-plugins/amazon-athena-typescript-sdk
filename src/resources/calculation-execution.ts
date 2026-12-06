import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetListCalculationExecutionsSchema,
  type XAmzTargetListCalculationExecutions,
} from "../models/xamz-target-list-calculation-executions.js";
import {
  xAmzTargetStartCalculationExecutionSchema,
  type XAmzTargetStartCalculationExecution,
} from "../models/xamz-target-start-calculation-execution.js";
import {
  xAmzTargetStopCalculationExecutionSchema,
  type XAmzTargetStopCalculationExecution,
} from "../models/xamz-target-stop-calculation-execution.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class CalculationExecution {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Calculation Execution
   *
   * @remarks
   * Describes a previously submitted calculation execution.
   *
   * @returns Success
   *
   * @throws {@link CalculationExecution.GetCalculationExecutionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCalculationExecution(
    request: CalculationExecution.GetCalculationExecutionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CalculationExecution.GetCalculationExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCalculationExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CalculationExecution.GetCalculationExecutionError,
      },
      options,
    );
  }

  /**
   * List Calculation Executions
   *
   * @remarks
   * Lists the calculations that have been submitted to a session in descending order. Newer
   * calculations are listed first; older calculations are listed later.
   *
   * @returns Success
   *
   * @throws {@link CalculationExecution.ListCalculationExecutionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCalculationExecutions(
    request: CalculationExecution.ListCalculationExecutionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CalculationExecution.ListCalculationExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCalculationExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCalculationExecutionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CalculationExecution.ListCalculationExecutionsError,
      },
      options,
    );
  }

  /**
   * Start Calculation Execution
   *
   * @remarks
   * Submits calculations for execution within a session. You can supply the code to run as an
   * inline code block within the request. The request syntax requires the
   * StartCalculationExecutionRequest$CodeBlock parameter or the CalculationConfiguration$CodeBlock
   * parameter, but not both. Because CalculationConfiguration$CodeBlock is deprecated, use the
   * StartCalculationExecutionRequest$CodeBlock parameter instead.
   *
   * @returns Success
   *
   * @throws {@link CalculationExecution.StartCalculationExecutionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startCalculationExecution(
    request: CalculationExecution.StartCalculationExecutionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CalculationExecution.StartCalculationExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartCalculationExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartCalculationExecutionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CalculationExecution.StartCalculationExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Calculation Execution
   *
   * @remarks
   * Requests the cancellation of a calculation. A StopCalculationExecution call on a calculation
   * that is already in a terminal state (for example, STOPPED, FAILED, or COMPLETED) succeeds but
   * has no effect. Cancelling a calculation is done on a best effort basis. If a calculation cannot
   * be cancelled, you can be charged for its completion. If you are concerned about being charged
   * for a calculation that cannot be cancelled, consider terminating the session in which the
   * calculation is running.
   *
   * @returns Success
   *
   * @throws {@link CalculationExecution.StopCalculationExecutionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopCalculationExecution(
    request: CalculationExecution.StopCalculationExecutionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CalculationExecution.StopCalculationExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopCalculationExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopCalculationExecutionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CalculationExecution.StopCalculationExecutionError,
      },
      options,
    );
  }
}

export namespace CalculationExecution {
  export type GetCalculationExecutionRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class GetCalculationExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCalculationExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCalculationExecutionsRequestParams = {
    xAmzTarget: XAmzTargetListCalculationExecutions;
  };

  export class ListCalculationExecutionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCalculationExecutionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartCalculationExecutionRequestParams = {
    xAmzTarget: XAmzTargetStartCalculationExecution;
  };

  export class StartCalculationExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartCalculationExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopCalculationExecutionRequestParams = {
    xAmzTarget: XAmzTargetStopCalculationExecution;
  };

  export class StopCalculationExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopCalculationExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
