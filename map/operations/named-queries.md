<!-- Generated file — do not edit; regenerated with the SDK. -->

# NamedQueries — operations

Accessor: `client.namedQueries` · Source: `src/resources/named-queries.ts` · 6 operations · Request and error types: namespace `NamedQueries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetNamedQuery

- **Signature**: `batchGetNamedQuery(request: NamedQueries.BatchGetNamedQueryRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.BatchGetNamedQueryError>`
- **Wire**: `POST /#BatchGetNamedQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.BatchGetNamedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.BatchGetNamedQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaNamedQueriesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaNamedQueriesApi` | `xAmzTargetAmazonAthenaNamedQueriesApiSchema` | `src/models/xamz-target-amazon-athena-named-queries-api.ts` |

### createNamedQuery

- **Signature**: `createNamedQuery(request: NamedQueries.CreateNamedQueryRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.CreateNamedQueryError>`
- **Wire**: `POST /#CreateNamedQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.CreateNamedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.CreateNamedQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateNamedQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateNamedQuery` | `xAmzTargetCreateNamedQuerySchema` | `src/models/xamz-target-create-named-query.ts` |

### deleteNamedQuery

- **Signature**: `deleteNamedQuery(request: NamedQueries.DeleteNamedQueryRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.DeleteNamedQueryError>`
- **Wire**: `POST /#DeleteNamedQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.DeleteNamedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.DeleteNamedQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteNamedQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteNamedQuery` | `xAmzTargetDeleteNamedQuerySchema` | `src/models/xamz-target-delete-named-query.ts` |

### getNamedQuery

- **Signature**: `getNamedQuery(request: NamedQueries.GetNamedQueryRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.GetNamedQueryError>`
- **Wire**: `POST /#GetNamedQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.GetNamedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.GetNamedQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetNamedQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetNamedQuery` | `xAmzTargetGetNamedQuerySchema` | `src/models/xamz-target-get-named-query.ts` |

### listNamedQueries

- **Signature**: `listNamedQueries(request: NamedQueries.ListNamedQueriesRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.ListNamedQueriesError>`
- **Wire**: `POST /#ListNamedQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.ListNamedQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.ListNamedQueriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNamedQueries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNamedQueries` | `xAmzTargetListNamedQueriesSchema` | `src/models/xamz-target-list-named-queries.ts` |

### updateNamedQuery

- **Signature**: `updateNamedQuery(request: NamedQueries.UpdateNamedQueryRequest, options?: RequestOptions): ApiPromise<undefined, NamedQueries.UpdateNamedQueryError>`
- **Wire**: `POST /#UpdateNamedQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NamedQueries.UpdateNamedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NamedQueries.UpdateNamedQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNamedQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNamedQuery` | `xAmzTargetUpdateNamedQuerySchema` | `src/models/xamz-target-update-named-query.ts` |

