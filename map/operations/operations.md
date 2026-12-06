<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 18 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPresignedNotebookUrl

- **Signature**: `createPresignedNotebookUrl(request: Operations.CreatePresignedNotebookUrlRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreatePresignedNotebookUrlError>`
- **Wire**: `POST /#CreatePresignedNotebookUrl`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.CreatePresignedNotebookUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePresignedNotebookUrlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePresignedNotebookUrl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePresignedNotebookUrl` | `xAmzTargetCreatePresignedNotebookUrlSchema` | `src/models/xamz-target-create-presigned-notebook-url.ts` |

### getCalculationExecutionCode

- **Signature**: `getCalculationExecutionCode(request: Operations.GetCalculationExecutionCodeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCalculationExecutionCodeError>`
- **Wire**: `POST /#GetCalculationExecutionCode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetCalculationExecutionCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCalculationExecutionCodeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCalculationExecutionCode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCalculationExecutionCode` | `xAmzTargetGetCalculationExecutionCodeSchema` | `src/models/xamz-target-get-calculation-execution-code.ts` |

### getCalculationExecutionStatus

- **Signature**: `getCalculationExecutionStatus(request: Operations.GetCalculationExecutionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCalculationExecutionStatusError>`
- **Wire**: `POST /#GetCalculationExecutionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetCalculationExecutionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCalculationExecutionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCalculationExecutionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCalculationExecutionStatus` | `xAmzTargetGetCalculationExecutionStatusSchema` | `src/models/xamz-target-get-calculation-execution-status.ts` |

### getCapacityAssignmentConfiguration

- **Signature**: `getCapacityAssignmentConfiguration(request: Operations.GetCapacityAssignmentConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetCapacityAssignmentConfigurationError>`
- **Wire**: `POST /#GetCapacityAssignmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetCapacityAssignmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCapacityAssignmentConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCapacityAssignmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCapacityAssignmentConfiguration` | `xAmzTargetGetCapacityAssignmentConfigurationSchema` | `src/models/xamz-target-get-capacity-assignment-configuration.ts` |

### getQueryResults

- **Signature**: `getQueryResults(request: Operations.GetQueryResultsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetQueryResultsError>`
- **Wire**: `POST /#GetQueryResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryResultsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryResults` | `xAmzTargetGetQueryResultsSchema` | `src/models/xamz-target-get-query-results.ts` |

### getQueryRuntimeStatistics

- **Signature**: `getQueryRuntimeStatistics(request: Operations.GetQueryRuntimeStatisticsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetQueryRuntimeStatisticsError>`
- **Wire**: `POST /#GetQueryRuntimeStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetQueryRuntimeStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryRuntimeStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryRuntimeStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryRuntimeStatistics` | `xAmzTargetGetQueryRuntimeStatisticsSchema` | `src/models/xamz-target-get-query-runtime-statistics.ts` |

### getResourceDashboard

- **Signature**: `getResourceDashboard(request: Operations.GetResourceDashboardRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetResourceDashboardError>`
- **Wire**: `POST /#GetResourceDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetResourceDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourceDashboardRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourceDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourceDashboard` | `xAmzTargetGetResourceDashboardSchema` | `src/models/xamz-target-get-resource-dashboard.ts` |

### getSessionEndpoint

- **Signature**: `getSessionEndpoint(request: Operations.GetSessionEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSessionEndpointError>`
- **Wire**: `POST /#GetSessionEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetSessionEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSessionEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSessionEndpoint` | `xAmzTargetGetSessionEndpointSchema` | `src/models/xamz-target-get-session-endpoint.ts` |

### getSessionStatus

- **Signature**: `getSessionStatus(request: Operations.GetSessionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSessionStatusError>`
- **Wire**: `POST /#GetSessionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.GetSessionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSessionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSessionStatus` | `xAmzTargetGetSessionStatusSchema` | `src/models/xamz-target-get-session-status.ts` |

### listApplicationDpuSizes

- **Signature**: `listApplicationDpuSizes(request: Operations.ListApplicationDpuSizesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListApplicationDpuSizesError>`
- **Wire**: `POST /#ListApplicationDPUSizes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.ListApplicationDpuSizesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListApplicationDpuSizesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationDpuSizes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationDpuSizes` | `xAmzTargetListApplicationDpuSizesSchema` | `src/models/xamz-target-list-application-dpu-sizes.ts` |

### listEngineVersions

- **Signature**: `listEngineVersions(request: Operations.ListEngineVersionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListEngineVersionsError>`
- **Wire**: `POST /#ListEngineVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.ListEngineVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEngineVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEngineVersions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEngineVersions` | `xAmzTargetListEngineVersionsSchema` | `src/models/xamz-target-list-engine-versions.ts` |

### listExecutors

- **Signature**: `listExecutors(request: Operations.ListExecutorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListExecutorsError>`
- **Wire**: `POST /#ListExecutors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.ListExecutorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExecutorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExecutors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExecutors` | `xAmzTargetListExecutorsSchema` | `src/models/xamz-target-list-executors.ts` |

### listNotebookSessions

- **Signature**: `listNotebookSessions(request: Operations.ListNotebookSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListNotebookSessionsError>`
- **Wire**: `POST /#ListNotebookSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.ListNotebookSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListNotebookSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNotebookSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNotebookSessions` | `xAmzTargetListNotebookSessionsSchema` | `src/models/xamz-target-list-notebook-sessions.ts` |

### listSystemTableStatuses

- **Signature**: `listSystemTableStatuses(request: Operations.ListSystemTableStatusesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListSystemTableStatusesError>`
- **Wire**: `POST /#ListSystemTableStatuses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.ListSystemTableStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSystemTableStatusesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSystemTableStatuses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSystemTableStatuses` | `xAmzTargetListSystemTableStatusesSchema` | `src/models/xamz-target-list-system-table-statuses.ts` |

### putCapacityAssignmentConfiguration

- **Signature**: `putCapacityAssignmentConfiguration(request: Operations.PutCapacityAssignmentConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PutCapacityAssignmentConfigurationError>`
- **Wire**: `POST /#PutCapacityAssignmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.PutCapacityAssignmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutCapacityAssignmentConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutCapacityAssignmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutCapacityAssignmentConfiguration` | `xAmzTargetPutCapacityAssignmentConfigurationSchema` | `src/models/xamz-target-put-capacity-assignment-configuration.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### terminateSession

- **Signature**: `terminateSession(request: Operations.TerminateSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TerminateSessionError>`
- **Wire**: `POST /#TerminateSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.TerminateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TerminateSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaOperationsApi` | `xAmzTargetAmazonAthenaOperationsApiSchema` | `src/models/xamz-target-amazon-athena-operations-api.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

