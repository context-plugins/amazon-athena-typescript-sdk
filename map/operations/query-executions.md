<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueryExecutions — operations

Accessor: `client.queryExecutions` · Source: `src/resources/query-executions.ts` · 7 operations · Request and error types: namespace `QueryExecutions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetQueryExecution

- **Signature**: `batchGetQueryExecution(request: QueryExecutions.BatchGetQueryExecutionRequest, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.BatchGetQueryExecutionError>`
- **Wire**: `POST /#BatchGetQueryExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.BatchGetQueryExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.BatchGetQueryExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaQueryExecutionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaQueryExecutionsApi` | `xAmzTargetAmazonAthenaQueryExecutionsApiSchema` | `src/models/xamz-target-amazon-athena-query-executions-api.ts` |

### getQueryExecution

- **Signature**: `getQueryExecution(request: QueryExecutions.GetQueryExecutionRequest, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.GetQueryExecutionError>`
- **Wire**: `POST /#GetQueryExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.GetQueryExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.GetQueryExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryExecution` | `xAmzTargetGetQueryExecutionSchema` | `src/models/xamz-target-get-query-execution.ts` |

### getQueryResults2

- **Signature**: `getQueryResults2(request: QueryExecutions.GetQueryResults2Request, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.GetQueryResults2Error>`
- **Wire**: `POST /#GetQueryResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.GetQueryResults2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.GetQueryResults2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryResults` | `xAmzTargetGetQueryResultsSchema` | `src/models/xamz-target-get-query-results.ts` |

### getQueryRuntimeStatistics2

- **Signature**: `getQueryRuntimeStatistics2(request: QueryExecutions.GetQueryRuntimeStatistics2Request, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.GetQueryRuntimeStatistics2Error>`
- **Wire**: `POST /#GetQueryRuntimeStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.GetQueryRuntimeStatistics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.GetQueryRuntimeStatistics2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryRuntimeStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryRuntimeStatistics` | `xAmzTargetGetQueryRuntimeStatisticsSchema` | `src/models/xamz-target-get-query-runtime-statistics.ts` |

### listQueryExecutions

- **Signature**: `listQueryExecutions(request: QueryExecutions.ListQueryExecutionsRequest, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.ListQueryExecutionsError>`
- **Wire**: `POST /#ListQueryExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.ListQueryExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.ListQueryExecutionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListQueryExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListQueryExecutions` | `xAmzTargetListQueryExecutionsSchema` | `src/models/xamz-target-list-query-executions.ts` |

### startQueryExecution

- **Signature**: `startQueryExecution(request: QueryExecutions.StartQueryExecutionRequest, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.StartQueryExecutionError>`
- **Wire**: `POST /#StartQueryExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.StartQueryExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.StartQueryExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartQueryExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartQueryExecution` | `xAmzTargetStartQueryExecutionSchema` | `src/models/xamz-target-start-query-execution.ts` |

### stopQueryExecution

- **Signature**: `stopQueryExecution(request: QueryExecutions.StopQueryExecutionRequest, options?: RequestOptions): ApiPromise<undefined, QueryExecutions.StopQueryExecutionError>`
- **Wire**: `POST /#StopQueryExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `QueryExecutions.StopQueryExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryExecutions.StopQueryExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopQueryExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopQueryExecution` | `xAmzTargetStopQueryExecutionSchema` | `src/models/xamz-target-stop-query-execution.ts` |

