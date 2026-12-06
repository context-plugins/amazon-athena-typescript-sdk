<!-- Generated file — do not edit; regenerated with the SDK. -->

# CalculationExecution — operations

Accessor: `client.calculationExecution` · Source: `src/resources/calculation-execution.ts` · 4 operations · Request and error types: namespace `CalculationExecution`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCalculationExecution

- **Signature**: `getCalculationExecution(request: CalculationExecution.GetCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise<undefined, CalculationExecution.GetCalculationExecutionError>`
- **Wire**: `POST /#GetCalculationExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CalculationExecution.GetCalculationExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculationExecution.GetCalculationExecutionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### listCalculationExecutions

- **Signature**: `listCalculationExecutions(request: CalculationExecution.ListCalculationExecutionsRequestParams, options?: RequestOptions): ApiPromise<undefined, CalculationExecution.ListCalculationExecutionsError>`
- **Wire**: `POST /#ListCalculationExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CalculationExecution.ListCalculationExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculationExecution.ListCalculationExecutionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCalculationExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCalculationExecutions` | `xAmzTargetListCalculationExecutionsSchema` | `src/models/xamz-target-list-calculation-executions.ts` |

### startCalculationExecution

- **Signature**: `startCalculationExecution(request: CalculationExecution.StartCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise<undefined, CalculationExecution.StartCalculationExecutionError>`
- **Wire**: `POST /#StartCalculationExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CalculationExecution.StartCalculationExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculationExecution.StartCalculationExecutionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartCalculationExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartCalculationExecution` | `xAmzTargetStartCalculationExecutionSchema` | `src/models/xamz-target-start-calculation-execution.ts` |

### stopCalculationExecution

- **Signature**: `stopCalculationExecution(request: CalculationExecution.StopCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise<undefined, CalculationExecution.StopCalculationExecutionError>`
- **Wire**: `POST /#StopCalculationExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `CalculationExecution.StopCalculationExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculationExecution.StopCalculationExecutionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopCalculationExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopCalculationExecution` | `xAmzTargetStopCalculationExecutionSchema` | `src/models/xamz-target-stop-calculation-execution.ts` |

