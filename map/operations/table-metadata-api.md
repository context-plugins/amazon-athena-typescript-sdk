<!-- Generated file — do not edit; regenerated with the SDK. -->

# TableMetadataApi — operations

Accessor: `client.tableMetadataApi` · Source: `src/resources/table-metadata-api.ts` · 2 operations · Request and error types: namespace `TableMetadataApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTableMetadata

- **Signature**: `getTableMetadata(request: TableMetadataApi.GetTableMetadataRequest, options?: RequestOptions): ApiPromise<undefined, TableMetadataApi.GetTableMetadataError>`
- **Wire**: `POST /#GetTableMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `TableMetadataApi.GetTableMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TableMetadataApi.GetTableMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaTableMetadataApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaTableMetadataApi` | `xAmzTargetAmazonAthenaTableMetadataApiSchema` | `src/models/xamz-target-amazon-athena-table-metadata-api.ts` |

### listTableMetadata

- **Signature**: `listTableMetadata(request: TableMetadataApi.ListTableMetadataRequest, options?: RequestOptions): ApiPromise<undefined, TableMetadataApi.ListTableMetadataError>`
- **Wire**: `POST /#ListTableMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `TableMetadataApi.ListTableMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TableMetadataApi.ListTableMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTableMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTableMetadata` | `xAmzTargetListTableMetadataSchema` | `src/models/xamz-target-list-table-metadata.ts` |

