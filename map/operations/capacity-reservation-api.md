<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityReservationApi — operations

Accessor: `client.capacityReservationApi` · Source: `src/resources/capacity-reservation-api.ts` · 6 operations · Request and error types: namespace `CapacityReservationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCapacityReservation

- **Signature**: `cancelCapacityReservation(request: CapacityReservationApi.CancelCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.CancelCapacityReservationError>`
- **Wire**: `POST /#CancelCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.CancelCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.CancelCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaCapacityReservationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaCapacityReservationApi` | `xAmzTargetAmazonAthenaCapacityReservationApiSchema` | `src/models/xamz-target-amazon-athena-capacity-reservation-api.ts` |

### createCapacityReservation

- **Signature**: `createCapacityReservation(request: CapacityReservationApi.CreateCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.CreateCapacityReservationError>`
- **Wire**: `POST /#CreateCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.CreateCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.CreateCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCapacityReservation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCapacityReservation` | `xAmzTargetCreateCapacityReservationSchema` | `src/models/xamz-target-create-capacity-reservation.ts` |

### deleteCapacityReservation

- **Signature**: `deleteCapacityReservation(request: CapacityReservationApi.DeleteCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.DeleteCapacityReservationError>`
- **Wire**: `POST /#DeleteCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.DeleteCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.DeleteCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCapacityReservation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCapacityReservation` | `xAmzTargetDeleteCapacityReservationSchema` | `src/models/xamz-target-delete-capacity-reservation.ts` |

### getCapacityReservation

- **Signature**: `getCapacityReservation(request: CapacityReservationApi.GetCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.GetCapacityReservationError>`
- **Wire**: `POST /#GetCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.GetCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.GetCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCapacityReservation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCapacityReservation` | `xAmzTargetGetCapacityReservationSchema` | `src/models/xamz-target-get-capacity-reservation.ts` |

### listCapacityReservations

- **Signature**: `listCapacityReservations(request: CapacityReservationApi.ListCapacityReservationsRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.ListCapacityReservationsError>`
- **Wire**: `POST /#ListCapacityReservations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.ListCapacityReservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.ListCapacityReservationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCapacityReservations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCapacityReservations` | `xAmzTargetListCapacityReservationsSchema` | `src/models/xamz-target-list-capacity-reservations.ts` |

### updateCapacityReservation

- **Signature**: `updateCapacityReservation(request: CapacityReservationApi.UpdateCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, CapacityReservationApi.UpdateCapacityReservationError>`
- **Wire**: `POST /#UpdateCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CapacityReservationApi.UpdateCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityReservationApi.UpdateCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCapacityReservation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCapacityReservation` | `xAmzTargetUpdateCapacityReservationSchema` | `src/models/xamz-target-update-capacity-reservation.ts` |

