<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataCatalogs — operations

Accessor: `client.dataCatalogs` · Source: `src/resources/data-catalogs.ts` · 5 operations · Request and error types: namespace `DataCatalogs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataCatalog

- **Signature**: `createDataCatalog(request: DataCatalogs.CreateDataCatalogRequest, options?: RequestOptions): ApiPromise<undefined, DataCatalogs.CreateDataCatalogError>`
- **Wire**: `POST /#CreateDataCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `DataCatalogs.CreateDataCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataCatalogs.CreateDataCatalogRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaDataCatalogsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaDataCatalogsApi` | `xAmzTargetAmazonAthenaDataCatalogsApiSchema` | `src/models/xamz-target-amazon-athena-data-catalogs-api.ts` |

### deleteDataCatalog

- **Signature**: `deleteDataCatalog(request: DataCatalogs.DeleteDataCatalogRequest, options?: RequestOptions): ApiPromise<undefined, DataCatalogs.DeleteDataCatalogError>`
- **Wire**: `POST /#DeleteDataCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `DataCatalogs.DeleteDataCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataCatalogs.DeleteDataCatalogRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDataCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDataCatalog` | `xAmzTargetDeleteDataCatalogSchema` | `src/models/xamz-target-delete-data-catalog.ts` |

### getDataCatalog

- **Signature**: `getDataCatalog(request: DataCatalogs.GetDataCatalogRequest, options?: RequestOptions): ApiPromise<undefined, DataCatalogs.GetDataCatalogError>`
- **Wire**: `POST /#GetDataCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `DataCatalogs.GetDataCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataCatalogs.GetDataCatalogRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDataCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDataCatalog` | `xAmzTargetGetDataCatalogSchema` | `src/models/xamz-target-get-data-catalog.ts` |

### listDataCatalogs

- **Signature**: `listDataCatalogs(request: DataCatalogs.ListDataCatalogsRequest, options?: RequestOptions): ApiPromise<undefined, DataCatalogs.ListDataCatalogsError>`
- **Wire**: `POST /#ListDataCatalogs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `DataCatalogs.ListDataCatalogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataCatalogs.ListDataCatalogsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDataCatalogs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDataCatalogs` | `xAmzTargetListDataCatalogsSchema` | `src/models/xamz-target-list-data-catalogs.ts` |

### updateDataCatalog

- **Signature**: `updateDataCatalog(request: DataCatalogs.UpdateDataCatalogRequest, options?: RequestOptions): ApiPromise<undefined, DataCatalogs.UpdateDataCatalogError>`
- **Wire**: `POST /#UpdateDataCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `DataCatalogs.UpdateDataCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataCatalogs.UpdateDataCatalogRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDataCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDataCatalog` | `xAmzTargetUpdateDataCatalogSchema` | `src/models/xamz-target-update-data-catalog.ts` |

