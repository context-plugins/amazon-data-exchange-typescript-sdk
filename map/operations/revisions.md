<!-- Generated file — do not edit; regenerated with the SDK. -->

# Revisions — operations

Accessor: `client.revisions` · Source: `src/resources/revisions.ts` · 5 operations · Request and error types: namespace `Revisions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRevision

- **Signature**: `createRevision(request: Revisions.CreateRevisionRequest, options?: RequestOptions): ApiPromise<CreateRevisionResponse, Revisions.CreateRevisionError>`
- **Wire**: `POST /v1/data-sets/{DataSetId}/revisions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRevisionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Revisions.CreateRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.CreateRevisionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsRevisionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRevisionsRequest` | `v1DataSetsRevisionsRequestSchema` | `src/models/v1-data-sets-revisions-request.ts` |
| `CreateRevisionResponse` | `createRevisionResponseSchema` | `src/models/create-revision-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRevision

- **Signature**: `deleteRevision(request: Revisions.DeleteRevisionRequest, options?: RequestOptions): ApiPromise<string, Revisions.DeleteRevisionError>`
- **Wire**: `DELETE /v1/data-sets/{DataSetId}/revisions/{RevisionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Revisions.DeleteRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.DeleteRevisionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getRevision

- **Signature**: `getRevision(request: Revisions.GetRevisionRequest, options?: RequestOptions): ApiPromise<GetRevisionResponse, Revisions.GetRevisionError>`
- **Wire**: `GET /v1/data-sets/{DataSetId}/revisions/{RevisionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRevisionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Revisions.GetRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.GetRevisionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRevisionResponse` | `getRevisionResponseSchema` | `src/models/get-revision-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataSetRevisions

- **Signature**: `listDataSetRevisions(request: Revisions.ListDataSetRevisionsRequest, options?: RequestOptions): ApiPromise<ListDataSetRevisionsResponse, Revisions.ListDataSetRevisionsError>`
- **Wire**: `GET /v1/data-sets/{DataSetId}/revisions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSetRevisionsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Revisions.ListDataSetRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.ListDataSetRevisionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSetRevisionsResponse` | `listDataSetRevisionsResponseSchema` | `src/models/list-data-set-revisions-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRevision

- **Signature**: `updateRevision(request: Revisions.UpdateRevisionRequest, options?: RequestOptions): ApiPromise<UpdateRevisionResponse, Revisions.UpdateRevisionError>`
- **Wire**: `PATCH /v1/data-sets/{DataSetId}/revisions/{RevisionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRevisionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Revisions.UpdateRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.UpdateRevisionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsRevisionsRequestUpdateRevision` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRevisionsRequestUpdateRevision` | `v1DataSetsRevisionsRequestUpdateRevisionSchema` | `src/models/v1-data-sets-revisions-request-update-revision.ts` |
| `UpdateRevisionResponse` | `updateRevisionResponseSchema` | `src/models/update-revision-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

