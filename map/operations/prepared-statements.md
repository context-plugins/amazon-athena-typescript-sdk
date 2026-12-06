<!-- Generated file — do not edit; regenerated with the SDK. -->

# PreparedStatements — operations

Accessor: `client.preparedStatements` · Source: `src/resources/prepared-statements.ts` · 6 operations · Request and error types: namespace `PreparedStatements`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetPreparedStatement

- **Signature**: `batchGetPreparedStatement(request: PreparedStatements.BatchGetPreparedStatementRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.BatchGetPreparedStatementError>`
- **Wire**: `POST /#BatchGetPreparedStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.BatchGetPreparedStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.BatchGetPreparedStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaPreparedStatementsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaPreparedStatementsApi` | `xAmzTargetAmazonAthenaPreparedStatementsApiSchema` | `src/models/xamz-target-amazon-athena-prepared-statements-api.ts` |

### createPreparedStatement

- **Signature**: `createPreparedStatement(request: PreparedStatements.CreatePreparedStatementRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.CreatePreparedStatementError>`
- **Wire**: `POST /#CreatePreparedStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.CreatePreparedStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.CreatePreparedStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePreparedStatement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePreparedStatement` | `xAmzTargetCreatePreparedStatementSchema` | `src/models/xamz-target-create-prepared-statement.ts` |

### deletePreparedStatement

- **Signature**: `deletePreparedStatement(request: PreparedStatements.DeletePreparedStatementRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.DeletePreparedStatementError>`
- **Wire**: `POST /#DeletePreparedStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.DeletePreparedStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.DeletePreparedStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePreparedStatement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePreparedStatement` | `xAmzTargetDeletePreparedStatementSchema` | `src/models/xamz-target-delete-prepared-statement.ts` |

### getPreparedStatement

- **Signature**: `getPreparedStatement(request: PreparedStatements.GetPreparedStatementRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.GetPreparedStatementError>`
- **Wire**: `POST /#GetPreparedStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.GetPreparedStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.GetPreparedStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPreparedStatement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPreparedStatement` | `xAmzTargetGetPreparedStatementSchema` | `src/models/xamz-target-get-prepared-statement.ts` |

### listPreparedStatements

- **Signature**: `listPreparedStatements(request: PreparedStatements.ListPreparedStatementsRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.ListPreparedStatementsError>`
- **Wire**: `POST /#ListPreparedStatements`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.ListPreparedStatementsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.ListPreparedStatementsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPreparedStatements` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPreparedStatements` | `xAmzTargetListPreparedStatementsSchema` | `src/models/xamz-target-list-prepared-statements.ts` |

### updatePreparedStatement

- **Signature**: `updatePreparedStatement(request: PreparedStatements.UpdatePreparedStatementRequest, options?: RequestOptions): ApiPromise<undefined, PreparedStatements.UpdatePreparedStatementError>`
- **Wire**: `POST /#UpdatePreparedStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `PreparedStatements.UpdatePreparedStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PreparedStatements.UpdatePreparedStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePreparedStatement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePreparedStatement` | `xAmzTargetUpdatePreparedStatementSchema` | `src/models/xamz-target-update-prepared-statement.ts` |

