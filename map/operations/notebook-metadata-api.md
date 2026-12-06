<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotebookMetadataApi — operations

Accessor: `client.notebookMetadataApi` · Source: `src/resources/notebook-metadata-api.ts` · 3 operations · Request and error types: namespace `NotebookMetadataApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getNotebookMetadata

- **Signature**: `getNotebookMetadata(request: NotebookMetadataApi.GetNotebookMetadataRequest, options?: RequestOptions): ApiPromise<undefined, NotebookMetadataApi.GetNotebookMetadataError>`
- **Wire**: `POST /#GetNotebookMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NotebookMetadataApi.GetNotebookMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookMetadataApi.GetNotebookMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaNotebookMetadataApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaNotebookMetadataApi` | `xAmzTargetAmazonAthenaNotebookMetadataApiSchema` | `src/models/xamz-target-amazon-athena-notebook-metadata-api.ts` |

### listNotebookMetadata

- **Signature**: `listNotebookMetadata(request: NotebookMetadataApi.ListNotebookMetadataRequest, options?: RequestOptions): ApiPromise<undefined, NotebookMetadataApi.ListNotebookMetadataError>`
- **Wire**: `POST /#ListNotebookMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NotebookMetadataApi.ListNotebookMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookMetadataApi.ListNotebookMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNotebookMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNotebookMetadata` | `xAmzTargetListNotebookMetadataSchema` | `src/models/xamz-target-list-notebook-metadata.ts` |

### updateNotebookMetadata

- **Signature**: `updateNotebookMetadata(request: NotebookMetadataApi.UpdateNotebookMetadataRequest, options?: RequestOptions): ApiPromise<undefined, NotebookMetadataApi.UpdateNotebookMetadataError>`
- **Wire**: `POST /#UpdateNotebookMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `NotebookMetadataApi.UpdateNotebookMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookMetadataApi.UpdateNotebookMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNotebookMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNotebookMetadata` | `xAmzTargetUpdateNotebookMetadataSchema` | `src/models/xamz-target-update-notebook-metadata.ts` |

