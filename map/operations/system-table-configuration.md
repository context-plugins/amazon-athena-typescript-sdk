<!-- Generated file — do not edit; regenerated with the SDK. -->

# SystemTableConfiguration — operations

Accessor: `client.systemTableConfiguration` · Source: `src/resources/system-table-configuration.ts` · 4 operations · Request and error types: namespace `SystemTableConfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSystemTableConfiguration

- **Signature**: `createSystemTableConfiguration(request: SystemTableConfiguration.CreateSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SystemTableConfiguration.CreateSystemTableConfigurationError>`
- **Wire**: `POST /#CreateSystemTableConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `SystemTableConfiguration.CreateSystemTableConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SystemTableConfiguration.CreateSystemTableConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaSystemTableConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaSystemTableConfigurationApi` | `xAmzTargetAmazonAthenaSystemTableConfigurationApiSchema` | `src/models/xamz-target-amazon-athena-system-table-configuration-api.ts` |

### deleteSystemTableConfiguration

- **Signature**: `deleteSystemTableConfiguration(request: SystemTableConfiguration.DeleteSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SystemTableConfiguration.DeleteSystemTableConfigurationError>`
- **Wire**: `POST /#DeleteSystemTableConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `SystemTableConfiguration.DeleteSystemTableConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SystemTableConfiguration.DeleteSystemTableConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSystemTableConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSystemTableConfiguration` | `xAmzTargetDeleteSystemTableConfigurationSchema` | `src/models/xamz-target-delete-system-table-configuration.ts` |

### getSystemTableConfiguration

- **Signature**: `getSystemTableConfiguration(request: SystemTableConfiguration.GetSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SystemTableConfiguration.GetSystemTableConfigurationError>`
- **Wire**: `POST /#GetSystemTableConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `SystemTableConfiguration.GetSystemTableConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SystemTableConfiguration.GetSystemTableConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSystemTableConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSystemTableConfiguration` | `xAmzTargetGetSystemTableConfigurationSchema` | `src/models/xamz-target-get-system-table-configuration.ts` |

### updateSystemTableConfiguration

- **Signature**: `updateSystemTableConfiguration(request: SystemTableConfiguration.UpdateSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SystemTableConfiguration.UpdateSystemTableConfigurationError>`
- **Wire**: `POST /#UpdateSystemTableConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `SystemTableConfiguration.UpdateSystemTableConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SystemTableConfiguration.UpdateSystemTableConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSystemTableConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSystemTableConfiguration` | `xAmzTargetUpdateSystemTableConfigurationSchema` | `src/models/xamz-target-update-system-table-configuration.ts` |

