<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 6 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptDataGrant

- **Signature**: `acceptDataGrant(request: Operations.AcceptDataGrantRequest, options?: RequestOptions): ApiPromise<AcceptDataGrantResponse, Operations.AcceptDataGrantError>`
- **Wire**: `POST /v1/data-grants/{DataGrantArn}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptDataGrantResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.AcceptDataGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptDataGrantRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataGrantArn` | `path` | `DataGrantArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcceptDataGrantResponse` | `acceptDataGrantResponseSchema` | `src/models/accept-data-grant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReceivedDataGrant

- **Signature**: `getReceivedDataGrant(request: Operations.GetReceivedDataGrantRequest, options?: RequestOptions): ApiPromise<GetReceivedDataGrantResponse, Operations.GetReceivedDataGrantError>`
- **Wire**: `GET /v1/received-data-grants/{DataGrantArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReceivedDataGrantResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.GetReceivedDataGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetReceivedDataGrantRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataGrantArn` | `path` | `DataGrantArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReceivedDataGrantResponse` | `getReceivedDataGrantResponseSchema` | `src/models/get-received-data-grant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReceivedDataGrants

- **Signature**: `listReceivedDataGrants(request?: Operations.ListReceivedDataGrantsRequest, options?: RequestOptions): ApiPromise<ListReceivedDataGrantsResponse, Operations.ListReceivedDataGrantsError>`
- **Wire**: `GET /v1/received-data-grants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListReceivedDataGrantsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.ListReceivedDataGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReceivedDataGrantsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `acceptanceState` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListReceivedDataGrantsResponse` | `listReceivedDataGrantsResponseSchema` | `src/models/list-received-data-grants-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### revokeRevision

- **Signature**: `revokeRevision(request: Operations.RevokeRevisionRequest, options?: RequestOptions): ApiPromise<RevokeRevisionResponse, Operations.RevokeRevisionError>`
- **Wire**: `POST /v1/data-sets/{DataSetId}/revisions/{RevisionId}/revoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevokeRevisionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.RevokeRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RevokeRevisionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsRevisionsRevokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRevisionsRevokeRequest` | `v1DataSetsRevisionsRevokeRequestSchema` | `src/models/v1-data-sets-revisions-revoke-request.ts` |
| `RevokeRevisionResponse` | `revokeRevisionResponseSchema` | `src/models/revoke-revision-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### sendApiAsset

- **Signature**: `sendApiAsset(request: Operations.SendApiAssetRequest, options?: RequestOptions): ApiPromise<SendApiAssetResponse, Operations.SendApiAssetError>`
- **Wire**: `POST /v1`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendApiAssetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.SendApiAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendApiAssetRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznDataexchangeAssetId` | `header` | `x-amzn-dataexchange-asset-id` | `string` | yes |
| `xAmznDataexchangeDataSetId` | `header` | `x-amzn-dataexchange-data-set-id` | `string` | yes |
| `xAmznDataexchangeRevisionId` | `header` | `x-amzn-dataexchange-revision-id` | `string` | yes |
| `xAmznDataexchangeHttpMethod` | `header` | `x-amzn-dataexchange-http-method` | `string` | no |
| `xAmznDataexchangePath` | `header` | `x-amzn-dataexchange-path` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendApiAssetResponse` | `sendApiAssetResponseSchema` | `src/models/send-api-asset-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### sendDataSetNotification

- **Signature**: `sendDataSetNotification(request: Operations.SendDataSetNotificationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.SendDataSetNotificationError>`
- **Wire**: `POST /v1/data-sets/{DataSetId}/notification`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Operations.SendDataSetNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendDataSetNotificationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsNotificationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsNotificationRequest` | `v1DataSetsNotificationRequestSchema` | `src/models/v1-data-sets-notification-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

