<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataGrants — operations

Accessor: `client.dataGrants` · Source: `src/resources/data-grants.ts` · 4 operations · Request and error types: namespace `DataGrants`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataGrant

- **Signature**: `createDataGrant(request?: DataGrants.CreateDataGrantRequest, options?: RequestOptions): ApiPromise<CreateDataGrantResponse, DataGrants.CreateDataGrantError>`
- **Wire**: `POST /v1/data-grants`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataGrantResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `DataGrants.CreateDataGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataGrants.CreateDataGrantRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1DataGrantsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataGrantsRequest` | `v1DataGrantsRequestSchema` | `src/models/v1-data-grants-request.ts` |
| `CreateDataGrantResponse` | `createDataGrantResponseSchema` | `src/models/create-data-grant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDataGrant

- **Signature**: `deleteDataGrant(request: DataGrants.DeleteDataGrantRequest, options?: RequestOptions): ApiPromise<string, DataGrants.DeleteDataGrantError>`
- **Wire**: `DELETE /v1/data-grants/{DataGrantId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `DataGrants.DeleteDataGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataGrants.DeleteDataGrantRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataGrantId` | `path` | `DataGrantId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDataGrant

- **Signature**: `getDataGrant(request: DataGrants.GetDataGrantRequest, options?: RequestOptions): ApiPromise<GetDataGrantResponse, DataGrants.GetDataGrantError>`
- **Wire**: `GET /v1/data-grants/{DataGrantId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataGrantResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `DataGrants.GetDataGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataGrants.GetDataGrantRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataGrantId` | `path` | `DataGrantId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataGrantResponse` | `getDataGrantResponseSchema` | `src/models/get-data-grant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataGrants

- **Signature**: `listDataGrants(request?: DataGrants.ListDataGrantsRequest, options?: RequestOptions): ApiPromise<ListDataGrantsResponse, DataGrants.ListDataGrantsError>`
- **Wire**: `GET /v1/data-grants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataGrantsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `DataGrants.ListDataGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataGrants.ListDataGrantsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataGrantsResponse` | `listDataGrantsResponseSchema` | `src/models/list-data-grants-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

