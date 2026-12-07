import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  acceptDataGrantResponseSchema,
  type AcceptDataGrantResponse,
} from "../models/accept-data-grant-response.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getReceivedDataGrantResponseSchema,
  type GetReceivedDataGrantResponse,
} from "../models/get-received-data-grant-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listReceivedDataGrantsResponseSchema,
  type ListReceivedDataGrantsResponse,
} from "../models/list-received-data-grants-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  revokeRevisionResponseSchema,
  type RevokeRevisionResponse,
} from "../models/revoke-revision-response.js";
import { sendApiAssetResponseSchema, type SendApiAssetResponse } from "../models/send-api-asset-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  v1DataSetsNotificationRequestSchema,
  type V1DataSetsNotificationRequest,
} from "../models/v1-data-sets-notification-request.js";
import {
  v1DataSetsRevisionsRevokeRequestSchema,
  type V1DataSetsRevisionsRevokeRequest,
} from "../models/v1-data-sets-revisions-revoke-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Data Grant
   *
   * @remarks
   * This operation accepts a data grant.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptDataGrantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptDataGrant(
    request: Operations.AcceptDataGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<AcceptDataGrantResponse, Operations.AcceptDataGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/data-grants/{DataGrantArn}/accept"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataGrantArn", value: request.dataGrantArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: acceptDataGrantResponseSchema },
        errorFactory: Operations.AcceptDataGrantError,
      },
      options,
    );
  }

  /**
   * Get Received Data Grant
   *
   * @remarks
   * This operation returns information about a received data grant.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetReceivedDataGrantError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReceivedDataGrant(
    request: Operations.GetReceivedDataGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReceivedDataGrantResponse, Operations.GetReceivedDataGrantError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/received-data-grants/{DataGrantArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataGrantArn", value: request.dataGrantArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReceivedDataGrantResponseSchema },
        errorFactory: Operations.GetReceivedDataGrantError,
      },
      options,
    );
  }

  /**
   * List Received Data Grants
   *
   * @remarks
   * This operation returns information about all received data grants.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReceivedDataGrantsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReceivedDataGrants(
    request: Operations.ListReceivedDataGrantsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListReceivedDataGrantsResponse, Operations.ListReceivedDataGrantsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/received-data-grants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "acceptanceState",
            value: request.acceptanceState,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listReceivedDataGrantsResponseSchema },
        errorFactory: Operations.ListReceivedDataGrantsError,
      },
      options,
    );
  }

  /**
   * Revoke Revision
   *
   * @remarks
   * This operation revokes subscribers' access to a revision.
   *
   * @returns Success
   *
   * @throws {@link Operations.RevokeRevisionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeRevision(
    request: Operations.RevokeRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<RevokeRevisionResponse, Operations.RevokeRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions/{RevisionId}/revoke"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsRevisionsRevokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: revokeRevisionResponseSchema },
        errorFactory: Operations.RevokeRevisionError,
      },
      options,
    );
  }

  /**
   * Send Api Asset
   *
   * @remarks
   * This operation invokes an API Gateway API asset. The request is proxied to the provider’s API
   * Gateway API.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendApiAssetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendApiAsset(
    request: Operations.SendApiAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<SendApiAssetResponse, Operations.SendApiAssetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "x-amzn-dataexchange-asset-id",
            value: request.xAmznDataexchangeAssetId,
            schema: s.string(),
          },
          {
            name: "x-amzn-dataexchange-data-set-id",
            value: request.xAmznDataexchangeDataSetId,
            schema: s.string(),
          },
          {
            name: "x-amzn-dataexchange-revision-id",
            value: request.xAmznDataexchangeRevisionId,
            schema: s.string(),
          },
          {
            name: "x-amzn-dataexchange-http-method",
            value: request.xAmznDataexchangeHttpMethod,
            schema: s.optional(s.string()),
          },
          {
            name: "x-amzn-dataexchange-path",
            value: request.xAmznDataexchangePath,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: sendApiAssetResponseSchema },
        errorFactory: Operations.SendApiAssetError,
      },
      options,
    );
  }

  /**
   * Send Data Set Notification
   *
   * @remarks
   * The type of event associated with the data set.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendDataSetNotificationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendDataSetNotification(
    request: Operations.SendDataSetNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.SendDataSetNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/notification"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsNotificationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.SendDataSetNotificationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptDataGrantRequest = {
    /** The Amazon Resource Name (ARN) of the data grant to accept. */
    dataGrantArn: string;
  };

  export class AcceptDataGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptDataGrantError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type GetReceivedDataGrantRequest = {
    /** The Amazon Resource Name (ARN) of the data grant. */
    dataGrantArn: string;
  };

  export class GetReceivedDataGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReceivedDataGrantError> = [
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

  export type ListReceivedDataGrantsRequest = {
    /** The maximum number of results to be included in the next page. */
    maxResults?: number;
    /** The pagination token used to retrieve the next page of results for this operation. */
    nextToken?: string;
    /** The acceptance state of the data grants to list. */
    acceptanceState?: string[];
  };

  export class ListReceivedDataGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReceivedDataGrantsError> = [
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

  export type RevokeRevisionRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
    body?: V1DataSetsRevisionsRevokeRequest;
  };

  export class RevokeRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeRevisionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type SendApiAssetRequest = {
    /** Asset ID value for the API request. */
    xAmznDataexchangeAssetId: string;
    /** Data set ID value for the API request. */
    xAmznDataexchangeDataSetId: string;
    /** Revision ID value for the API request. */
    xAmznDataexchangeRevisionId: string;
    /**
     * HTTP method value for the API request. Alternatively, you can use the appropriate verb in
     * your request.
     */
    xAmznDataexchangeHttpMethod?: string;
    /**
     * URI path value for the API request. Alternatively, you can set the URI path directly by
     * invoking /v1/{pathValue}.
     */
    xAmznDataexchangePath?: string;
    body?: string;
  };

  export class SendApiAssetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendApiAssetError> = [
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

  export type SendDataSetNotificationRequest = {
    /** Affected data set of the notification. */
    dataSetId: string;
    body?: V1DataSetsNotificationRequest;
  };

  export class SendDataSetNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendDataSetNotificationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
