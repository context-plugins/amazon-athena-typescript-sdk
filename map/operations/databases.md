<!-- Generated file — do not edit; regenerated with the SDK. -->

# Databases — operations

Accessor: `client.databases` · Source: `src/resources/databases.ts` · 2 operations · Request and error types: namespace `Databases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDatabase

- **Signature**: `getDatabase(request: Databases.GetDatabaseRequest, options?: RequestOptions): ApiPromise<undefined, Databases.GetDatabaseError>`
- **Wire**: `POST /#GetDatabase`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Databases.GetDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.GetDatabaseRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaDatabasesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaDatabasesApi` | `xAmzTargetAmazonAthenaDatabasesApiSchema` | `src/models/xamz-target-amazon-athena-databases-api.ts` |

### listDatabases

- **Signature**: `listDatabases(request: Databases.ListDatabasesRequest, options?: RequestOptions): ApiPromise<undefined, Databases.ListDatabasesError>`
- **Wire**: `POST /#ListDatabases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Databases.ListDatabasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.ListDatabasesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDatabases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDatabases` | `xAmzTargetListDatabasesSchema` | `src/models/xamz-target-list-databases.ts` |

