<!-- Generated file — do not edit; regenerated with the SDK. -->

# Assets — operations

Accessor: `client.assets` · Source: `src/resources/assets.ts` · 4 operations · Request and error types: namespace `Assets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAsset

- **Signature**: `deleteAsset(request: Assets.DeleteAssetRequest, options?: RequestOptions): ApiPromise<string, Assets.DeleteAssetError>`
- **Wire**: `DELETE /v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Assets.DeleteAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.DeleteAssetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetId` | `path` | `AssetId` | `string` | yes |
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

### getAsset

- **Signature**: `getAsset(request: Assets.GetAssetRequest, options?: RequestOptions): ApiPromise<GetAssetResponse, Assets.GetAssetError>`
- **Wire**: `GET /v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Assets.GetAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.GetAssetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetId` | `path` | `AssetId` | `string` | yes |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssetResponse` | `getAssetResponseSchema` | `src/models/get-asset-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listRevisionAssets

- **Signature**: `listRevisionAssets(request: Assets.ListRevisionAssetsRequest, options?: RequestOptions): ApiPromise<ListRevisionAssetsResponse, Assets.ListRevisionAssetsError>`
- **Wire**: `GET /v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRevisionAssetsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Assets.ListRevisionAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListRevisionAssetsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRevisionAssetsResponse` | `listRevisionAssetsResponseSchema` | `src/models/list-revision-assets-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAsset

- **Signature**: `updateAsset(request: Assets.UpdateAssetRequest, options?: RequestOptions): ApiPromise<UpdateAssetResponse, Assets.UpdateAssetError>`
- **Wire**: `PATCH /v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssetResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `Assets.UpdateAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.UpdateAssetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetId` | `path` | `AssetId` | `string` | yes |
| `dataSetId` | `path` | `DataSetId` | `string` | yes |
| `revisionId` | `path` | `RevisionId` | `string` | yes |
| `body` | `body` | — | `V1DataSetsRevisionsAssetsAssetIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DataSetsRevisionsAssetsAssetIdRequest` | `v1DataSetsRevisionsAssetsAssetIdRequestSchema` | `src/models/v1-data-sets-revisions-assets-asset-id-request.ts` |
| `UpdateAssetResponse` | `updateAssetResponseSchema` | `src/models/update-asset-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

