import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  createEventActionResponseSchema,
  type CreateEventActionResponse,
} from "../models/create-event-action-response.js";
import {
  getEventActionResponseSchema,
  type GetEventActionResponse,
} from "../models/get-event-action-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEventActionsResponseSchema,
  type ListEventActionsResponse,
} from "../models/list-event-actions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceLimitExceededExceptionSchema,
  type ServiceLimitExceededException,
} from "../models/service-limit-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateEventActionResponseSchema,
  type UpdateEventActionResponse,
} from "../models/update-event-action-response.js";
import {
  v1EventActionsRequestUpdateEventActionSchema,
  type V1EventActionsRequestUpdateEventAction,
} from "../models/v1-event-actions-request-update-event-action.js";
import {
  v1EventActionsRequestSchema,
  type V1EventActionsRequest,
} from "../models/v1-event-actions-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EventActions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Action
   *
   * @remarks
   * This operation creates an event action.
   *
   * @returns Success
   *
   * @throws {@link EventActions.CreateEventActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventAction(
    request: EventActions.CreateEventActionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEventActionResponse, EventActions.CreateEventActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/event-actions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1EventActionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventActionResponseSchema },
        errorFactory: EventActions.CreateEventActionError,
      },
      options,
    );
  }

  /**
   * Delete Event Action
   *
   * @remarks
   * This operation deletes the event action.
   *
   * @returns Success
   *
   * @throws {@link EventActions.DeleteEventActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventAction(
    request: EventActions.DeleteEventActionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, EventActions.DeleteEventActionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/event-actions/{EventActionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EventActionId", value: request.eventActionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: EventActions.DeleteEventActionError,
      },
      options,
    );
  }

  /**
   * Get Event Action
   *
   * @remarks
   * This operation retrieves information about an event action.
   *
   * @returns Success
   *
   * @throws {@link EventActions.GetEventActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventAction(
    request: EventActions.GetEventActionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventActionResponse, EventActions.GetEventActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/event-actions/{EventActionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EventActionId", value: request.eventActionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventActionResponseSchema },
        errorFactory: EventActions.GetEventActionError,
      },
      options,
    );
  }

  /**
   * List Event Actions
   *
   * @remarks
   * This operation lists your event actions.
   *
   * @returns Success
   *
   * @throws {@link EventActions.ListEventActionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventActions(
    request: EventActions.ListEventActionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEventActionsResponse, EventActions.ListEventActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/event-actions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "eventSourceId", value: request.eventSourceId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventActionsResponseSchema },
        errorFactory: EventActions.ListEventActionsError,
      },
      options,
    );
  }

  /**
   * Update Event Action
   *
   * @remarks
   * This operation updates the event action.
   *
   * @returns Success
   *
   * @throws {@link EventActions.UpdateEventActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventAction(
    request: EventActions.UpdateEventActionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEventActionResponse, EventActions.UpdateEventActionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/event-actions/{EventActionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EventActionId", value: request.eventActionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1EventActionsRequestUpdateEventActionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEventActionResponseSchema },
        errorFactory: EventActions.UpdateEventActionError,
      },
      options,
    );
  }
}

export namespace EventActions {
  export type CreateEventActionRequest = {
    body?: V1EventActionsRequest;
  };

  export class CreateEventActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventActionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteEventActionRequest = {
    /** The unique identifier for the event action. */
    eventActionId: string;
  };

  export class DeleteEventActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventActionError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetEventActionRequest = {
    /** The unique identifier for the event action. */
    eventActionId: string;
  };

  export class GetEventActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventActionError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListEventActionsRequest = {
    /** The unique identifier for the event source. */
    eventSourceId?: string;
    /** The maximum number of results returned by a single call. */
    maxResults?: number;
    /** The token value retrieved from a previous call to access the next page of results. */
    nextToken?: string;
  };

  export class ListEventActionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventActionsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateEventActionRequest = {
    /** The unique identifier for the event action. */
    eventActionId: string;
    body?: V1EventActionsRequestUpdateEventAction;
  };

  export class UpdateEventActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventActionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
