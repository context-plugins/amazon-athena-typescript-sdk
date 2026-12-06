<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notebook — operations

Accessor: `client.notebook` · Source: `src/resources/notebook.ts` · 5 operations · Request and error types: namespace `Notebook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNotebook

- **Signature**: `createNotebook(request: Notebook.CreateNotebookRequest, options?: RequestOptions): ApiPromise<undefined, Notebook.CreateNotebookError>`
- **Wire**: `POST /#CreateNotebook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Notebook.CreateNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebook.CreateNotebookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaNotebookApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaNotebookApi` | `xAmzTargetAmazonAthenaNotebookApiSchema` | `src/models/xamz-target-amazon-athena-notebook-api.ts` |

### deleteNotebook

- **Signature**: `deleteNotebook(request: Notebook.DeleteNotebookRequest, options?: RequestOptions): ApiPromise<undefined, Notebook.DeleteNotebookError>`
- **Wire**: `POST /#DeleteNotebook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Notebook.DeleteNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebook.DeleteNotebookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteNotebook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteNotebook` | `xAmzTargetDeleteNotebookSchema` | `src/models/xamz-target-delete-notebook.ts` |

### exportNotebook

- **Signature**: `exportNotebook(request: Notebook.ExportNotebookRequest, options?: RequestOptions): ApiPromise<undefined, Notebook.ExportNotebookError>`
- **Wire**: `POST /#ExportNotebook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Notebook.ExportNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebook.ExportNotebookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportNotebook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportNotebook` | `xAmzTargetExportNotebookSchema` | `src/models/xamz-target-export-notebook.ts` |

### importNotebook

- **Signature**: `importNotebook(request: Notebook.ImportNotebookRequest, options?: RequestOptions): ApiPromise<undefined, Notebook.ImportNotebookError>`
- **Wire**: `POST /#ImportNotebook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Notebook.ImportNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebook.ImportNotebookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportNotebook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportNotebook` | `xAmzTargetImportNotebookSchema` | `src/models/xamz-target-import-notebook.ts` |

### updateNotebook

- **Signature**: `updateNotebook(request: Notebook.UpdateNotebookRequest, options?: RequestOptions): ApiPromise<undefined, Notebook.UpdateNotebookError>`
- **Wire**: `POST /#UpdateNotebook`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Notebook.UpdateNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebook.UpdateNotebookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNotebook` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNotebook` | `xAmzTargetUpdateNotebookSchema` | `src/models/xamz-target-update-notebook.ts` |

