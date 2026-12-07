<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventActions — operations

Accessor: `client.eventActions` · Source: `src/resources/event-actions.ts` · 5 operations · Request and error types: namespace `EventActions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-exchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventAction

- **Signature**: `createEventAction(request?: EventActions.CreateEventActionRequest, options?: RequestOptions): ApiPromise<CreateEventActionResponse, EventActions.CreateEventActionError>`
- **Wire**: `POST /v1/event-actions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventActionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `EventActions.CreateEventActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventActions.CreateEventActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1EventActionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EventActionsRequest` | `v1EventActionsRequestSchema` | `src/models/v1-event-actions-request.ts` |
| `CreateEventActionResponse` | `createEventActionResponseSchema` | `src/models/create-event-action-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteEventAction

- **Signature**: `deleteEventAction(request: EventActions.DeleteEventActionRequest, options?: RequestOptions): ApiPromise<string, EventActions.DeleteEventActionError>`
- **Wire**: `DELETE /v1/event-actions/{EventActionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `EventActions.DeleteEventActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventActions.DeleteEventActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventActionId` | `path` | `EventActionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEventAction

- **Signature**: `getEventAction(request: EventActions.GetEventActionRequest, options?: RequestOptions): ApiPromise<GetEventActionResponse, EventActions.GetEventActionError>`
- **Wire**: `GET /v1/event-actions/{EventActionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventActionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `EventActions.GetEventActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventActions.GetEventActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventActionId` | `path` | `EventActionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventActionResponse` | `getEventActionResponseSchema` | `src/models/get-event-action-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEventActions

- **Signature**: `listEventActions(request?: EventActions.ListEventActionsRequest, options?: RequestOptions): ApiPromise<ListEventActionsResponse, EventActions.ListEventActionsError>`
- **Wire**: `GET /v1/event-actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventActionsResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `EventActions.ListEventActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventActions.ListEventActionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `eventSourceId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventActionsResponse` | `listEventActionsResponseSchema` | `src/models/list-event-actions-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEventAction

- **Signature**: `updateEventAction(request: EventActions.UpdateEventActionRequest, options?: RequestOptions): ApiPromise<UpdateEventActionResponse, EventActions.UpdateEventActionError>`
- **Wire**: `PATCH /v1/event-actions/{EventActionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEventActionResponse`
- **Error**: `AmazonDataExchangeError` with `kind: "api"`, an instance of `EventActions.UpdateEventActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventActions.UpdateEventActionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventActionId` | `path` | `EventActionId` | `string` | yes |
| `body` | `body` | — | `V1EventActionsRequestUpdateEventAction` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EventActionsRequestUpdateEventAction` | `v1EventActionsRequestUpdateEventActionSchema` | `src/models/v1-event-actions-request-update-event-action.ts` |
| `UpdateEventActionResponse` | `updateEventActionResponseSchema` | `src/models/update-event-action-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

