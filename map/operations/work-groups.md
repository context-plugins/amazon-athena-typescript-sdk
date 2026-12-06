<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkGroups — operations

Accessor: `client.workGroups` · Source: `src/resources/work-groups.ts` · 5 operations · Request and error types: namespace `WorkGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkGroup

- **Signature**: `createWorkGroup(request: WorkGroups.CreateWorkGroupRequest, options?: RequestOptions): ApiPromise<undefined, WorkGroups.CreateWorkGroupError>`
- **Wire**: `POST /#CreateWorkGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `WorkGroups.CreateWorkGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkGroups.CreateWorkGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaWorkGroupsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaWorkGroupsApi` | `xAmzTargetAmazonAthenaWorkGroupsApiSchema` | `src/models/xamz-target-amazon-athena-work-groups-api.ts` |

### deleteWorkGroup

- **Signature**: `deleteWorkGroup(request: WorkGroups.DeleteWorkGroupRequest, options?: RequestOptions): ApiPromise<undefined, WorkGroups.DeleteWorkGroupError>`
- **Wire**: `POST /#DeleteWorkGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `WorkGroups.DeleteWorkGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkGroups.DeleteWorkGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteWorkGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteWorkGroup` | `xAmzTargetDeleteWorkGroupSchema` | `src/models/xamz-target-delete-work-group.ts` |

### getWorkGroup

- **Signature**: `getWorkGroup(request: WorkGroups.GetWorkGroupRequest, options?: RequestOptions): ApiPromise<undefined, WorkGroups.GetWorkGroupError>`
- **Wire**: `POST /#GetWorkGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `WorkGroups.GetWorkGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkGroups.GetWorkGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetWorkGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetWorkGroup` | `xAmzTargetGetWorkGroupSchema` | `src/models/xamz-target-get-work-group.ts` |

### listWorkGroups

- **Signature**: `listWorkGroups(request: WorkGroups.ListWorkGroupsRequest, options?: RequestOptions): ApiPromise<undefined, WorkGroups.ListWorkGroupsError>`
- **Wire**: `POST /#ListWorkGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `WorkGroups.ListWorkGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkGroups.ListWorkGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWorkGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWorkGroups` | `xAmzTargetListWorkGroupsSchema` | `src/models/xamz-target-list-work-groups.ts` |

### updateWorkGroup

- **Signature**: `updateWorkGroup(request: WorkGroups.UpdateWorkGroupRequest, options?: RequestOptions): ApiPromise<undefined, WorkGroups.UpdateWorkGroupError>`
- **Wire**: `POST /#UpdateWorkGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `WorkGroups.UpdateWorkGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkGroups.UpdateWorkGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateWorkGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateWorkGroup` | `xAmzTargetUpdateWorkGroupSchema` | `src/models/xamz-target-update-work-group.ts` |

