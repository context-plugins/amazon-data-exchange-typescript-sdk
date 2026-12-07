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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRevisionResponseSchema,
  type CreateRevisionResponse,
} from "../models/create-revision-response.js";
import { getRevisionResponseSchema, type GetRevisionResponse } from "../models/get-revision-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDataSetRevisionsResponseSchema,
  type ListDataSetRevisionsResponse,
} from "../models/list-data-set-revisions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateRevisionResponseSchema,
  type UpdateRevisionResponse,
} from "../models/update-revision-response.js";
import {
  v1DataSetsRevisionsRequestUpdateRevisionSchema,
  type V1DataSetsRevisionsRequestUpdateRevision,
} from "../models/v1-data-sets-revisions-request-update-revision.js";
import {
  v1DataSetsRevisionsRequestSchema,
  type V1DataSetsRevisionsRequest,
} from "../models/v1-data-sets-revisions-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Revisions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Revision
   *
   * @remarks
   * This operation creates a revision for a data set.
   *
   * @returns Success
   *
   * @throws {@link Revisions.CreateRevisionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRevision(
    request: Revisions.CreateRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRevisionResponse, Revisions.CreateRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsRevisionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRevisionResponseSchema },
        errorFactory: Revisions.CreateRevisionError,
      },
      options,
    );
  }

  /**
   * Delete Revision
   *
   * @remarks
   * This operation deletes a revision.
   *
   * @returns Success
   *
   * @throws {@link Revisions.DeleteRevisionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRevision(
    request: Revisions.DeleteRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Revisions.DeleteRevisionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions/{RevisionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Revisions.DeleteRevisionError,
      },
      options,
    );
  }

  /**
   * Get Revision
   *
   * @remarks
   * This operation returns information about a revision.
   *
   * @returns Success
   *
   * @throws {@link Revisions.GetRevisionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRevision(
    request: Revisions.GetRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRevisionResponse, Revisions.GetRevisionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions/{RevisionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRevisionResponseSchema },
        errorFactory: Revisions.GetRevisionError,
      },
      options,
    );
  }

  /**
   * List Data Set Revisions
   *
   * @remarks
   * This operation lists a data set's revisions sorted by CreatedAt in descending order.
   *
   * @returns Success
   *
   * @throws {@link Revisions.ListDataSetRevisionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDataSetRevisions(
    request: Revisions.ListDataSetRevisionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSetRevisionsResponse, Revisions.ListDataSetRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSetRevisionsResponseSchema },
        errorFactory: Revisions.ListDataSetRevisionsError,
      },
      options,
    );
  }

  /**
   * Update Revision
   *
   * @remarks
   * This operation updates a revision.
   *
   * @returns Success
   *
   * @throws {@link Revisions.UpdateRevisionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRevision(
    request: Revisions.UpdateRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRevisionResponse, Revisions.UpdateRevisionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions/{RevisionId}"),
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
          schema: s.optional(s.lazy(() => v1DataSetsRevisionsRequestUpdateRevisionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRevisionResponseSchema },
        errorFactory: Revisions.UpdateRevisionError,
      },
      options,
    );
  }
}

export namespace Revisions {
  export type CreateRevisionRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    body?: V1DataSetsRevisionsRequest;
  };

  export class CreateRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRevisionError> = [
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

  export type DeleteRevisionRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
  };

  export class DeleteRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRevisionError> = [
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

  export type GetRevisionRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
  };

  export class GetRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRevisionError> = [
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

  export type ListDataSetRevisionsRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The maximum number of results returned by a single call. */
    maxResults?: number;
    /** The token value retrieved from a previous call to access the next page of results. */
    nextToken?: string;
  };

  export class ListDataSetRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSetRevisionsError> = [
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

  export type UpdateRevisionRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
    body?: V1DataSetsRevisionsRequestUpdateRevision;
  };

  export class UpdateRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRevisionError> = [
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
