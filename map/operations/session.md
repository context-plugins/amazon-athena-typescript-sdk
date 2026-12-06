<!-- Generated file — do not edit; regenerated with the SDK. -->

# Session — operations

Accessor: `client.session` · Source: `src/resources/session.ts` · 3 operations · Request and error types: namespace `Session`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-athena`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSession

- **Signature**: `getSession(request: Session.GetSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Session.GetSessionError>`
- **Wire**: `POST /#GetSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Session.GetSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.GetSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonAthenaSessionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonAthenaSessionApi` | `xAmzTargetAmazonAthenaSessionApiSchema` | `src/models/xamz-target-amazon-athena-session-api.ts` |

### listSessions

- **Signature**: `listSessions(request: Session.ListSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Session.ListSessionsError>`
- **Wire**: `POST /#ListSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Session.ListSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.ListSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSessions` | `xAmzTargetListSessionsSchema` | `src/models/xamz-target-list-sessions.ts` |

### startSession

- **Signature**: `startSession(request: Session.StartSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Session.StartSessionError>`
- **Wire**: `POST /#StartSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonAthenaError` with `kind: "api"`, an instance of `Session.StartSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.StartSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSession` | `xAmzTargetStartSessionSchema` | `src/models/xamz-target-start-session.ts` |

