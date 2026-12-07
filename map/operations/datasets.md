<!-- Generated file — do not edit; regenerated with the SDK. -->

# Datasets — operations

Accessor: `client.datasets` · Source: `src/resources/datasets.ts` · 5 operations · Request and error types: namespace `Datasets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataSet

- **Signature**: `createDataSet(request?: Datasets.CreateDataSetRequest, options?: RequestOptions): ApiPromise<CreateDataSetResponse, Datasets.CreateDataSetError>`
- **Wire**: `POST /v1/data-sets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataSetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Datasets.CreateDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.CreateDataSetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1DataSetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRequest` | `v1DataSetsRequestSchema` | `src/models/v1-data-sets-request.ts` |
| `CreateDataSetResponse` | `createDataSetResponseSchema` | `src/models/create-data-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDataSet

- **Signature**: `deleteDataSet(request: Datasets.DeleteDataSetRequest, options?: RequestOptions): ApiPromise<string, Datasets.DeleteDataSetError>`
- **Wire**: `DELETE /v1/data-sets/{DataSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Datasets.DeleteDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DeleteDataSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDataSet

- **Signature**: `getDataSet(request: Datasets.GetDataSetRequest, options?: RequestOptions): ApiPromise<GetDataSetResponse, Datasets.GetDataSetError>`
- **Wire**: `GET /v1/data-sets/{DataSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Datasets.GetDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.GetDataSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSetResponse` | `getDataSetResponseSchema` | `src/models/get-data-set-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataSets

- **Signature**: `listDataSets(request?: Datasets.ListDataSetsRequest, options?: RequestOptions): ApiPromise<ListDataSetsResponse, Datasets.ListDataSetsError>`
- **Wire**: `GET /v1/data-sets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSetsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Datasets.ListDataSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.ListDataSetsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `origin` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSetsResponse` | `listDataSetsResponseSchema` | `src/models/list-data-sets-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDataSet

- **Signature**: `updateDataSet(request: Datasets.UpdateDataSetRequest, options?: RequestOptions): ApiPromise<UpdateDataSetResponse, Datasets.UpdateDataSetError>`
- **Wire**: `PATCH /v1/data-sets/{DataSetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataSetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Datasets.UpdateDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.UpdateDataSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsRequestUpdateDataSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRequestUpdateDataSet` | `v1DataSetsRequestUpdateDataSetSchema` | `src/models/v1-data-sets-request-update-data-set.ts` |
| `UpdateDataSetResponse` | `updateDataSetResponseSchema` | `src/models/update-data-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

