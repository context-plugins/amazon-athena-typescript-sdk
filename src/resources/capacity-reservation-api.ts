import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonAthenaCapacityReservationApiSchema,
  type XAmzTargetAmazonAthenaCapacityReservationApi,
} from "../models/xamz-target-amazon-athena-capacity-reservation-api.js";
import {
  xAmzTargetCreateCapacityReservationSchema,
  type XAmzTargetCreateCapacityReservation,
} from "../models/xamz-target-create-capacity-reservation.js";
import {
  xAmzTargetDeleteCapacityReservationSchema,
  type XAmzTargetDeleteCapacityReservation,
} from "../models/xamz-target-delete-capacity-reservation.js";
import {
  xAmzTargetGetCapacityReservationSchema,
  type XAmzTargetGetCapacityReservation,
} from "../models/xamz-target-get-capacity-reservation.js";
import {
  xAmzTargetListCapacityReservationsSchema,
  type XAmzTargetListCapacityReservations,
} from "../models/xamz-target-list-capacity-reservations.js";
import {
  xAmzTargetUpdateCapacityReservationSchema,
  type XAmzTargetUpdateCapacityReservation,
} from "../models/xamz-target-update-capacity-reservation.js";
import type { Servers } from "../servers.js";

export class CapacityReservationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Capacity Reservation
   *
   * @remarks
   * Cancels the capacity reservation with the specified name. Cancelled reservations remain in your
   * account and will be deleted 45 days after cancellation. During the 45 days, you cannot
   * re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and
   * view it for historical reference.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.CancelCapacityReservationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCapacityReservation(
    request: CapacityReservationApi.CancelCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.CancelCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonAthenaCapacityReservationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.CancelCapacityReservationError,
      },
      options,
    );
  }

  /**
   * Create Capacity Reservation
   *
   * @remarks
   * Creates a capacity reservation with the specified name and number of requested data processing
   * units.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.CreateCapacityReservationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservation(
    request: CapacityReservationApi.CreateCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.CreateCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateCapacityReservationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.CreateCapacityReservationError,
      },
      options,
    );
  }

  /**
   * Delete Capacity Reservation
   *
   * @remarks
   * Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be
   * deleted. A deleted reservation is immediately removed from your account and can no longer be
   * referenced, including by its ARN. A deleted reservation cannot be called by
   * GetCapacityReservation, and deleted reservations do not appear in the output of
   * ListCapacityReservations.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.DeleteCapacityReservationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCapacityReservation(
    request: CapacityReservationApi.DeleteCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.DeleteCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteCapacityReservationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.DeleteCapacityReservationError,
      },
      options,
    );
  }

  /**
   * Get Capacity Reservation
   *
   * @remarks
   * Returns information about the capacity reservation with the specified name.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.GetCapacityReservationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityReservation(
    request: CapacityReservationApi.GetCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.GetCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCapacityReservationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.GetCapacityReservationError,
      },
      options,
    );
  }

  /**
   * List Capacity Reservations
   *
   * @remarks
   * Lists the capacity reservations for the current account.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.ListCapacityReservationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCapacityReservations(
    request: CapacityReservationApi.ListCapacityReservationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.ListCapacityReservationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCapacityReservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCapacityReservationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.ListCapacityReservationsError,
      },
      options,
    );
  }

  /**
   * Update Capacity Reservation
   *
   * @remarks
   * Updates the number of requested data processing units for the capacity reservation with the
   * specified name.
   *
   * @returns Success
   *
   * @throws {@link CapacityReservationApi.UpdateCapacityReservationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAthenaError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCapacityReservation(
    request: CapacityReservationApi.UpdateCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityReservationApi.UpdateCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateCapacityReservationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityReservationApi.UpdateCapacityReservationError,
      },
      options,
    );
  }
}

export namespace CapacityReservationApi {
  export type CancelCapacityReservationRequest = {
    xAmzTarget: XAmzTargetAmazonAthenaCapacityReservationApi;
  };

  export class CancelCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelCapacityReservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateCapacityReservationRequest = {
    xAmzTarget: XAmzTargetCreateCapacityReservation;
  };

  export class CreateCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCapacityReservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCapacityReservationRequest = {
    xAmzTarget: XAmzTargetDeleteCapacityReservation;
  };

  export class DeleteCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCapacityReservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCapacityReservationRequest = {
    xAmzTarget: XAmzTargetGetCapacityReservation;
  };

  export class GetCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCapacityReservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCapacityReservationsRequest = {
    xAmzTarget: XAmzTargetListCapacityReservations;
  };

  export class ListCapacityReservationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCapacityReservationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCapacityReservationRequest = {
    xAmzTarget: XAmzTargetUpdateCapacityReservation;
  };

  export class UpdateCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCapacityReservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
