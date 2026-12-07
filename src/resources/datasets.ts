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
  createDataSetResponseSchema,
  type CreateDataSetResponse,
} from "../models/create-data-set-response.js";
import { getDataSetResponseSchema, type GetDataSetResponse } from "../models/get-data-set-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listDataSetsResponseSchema, type ListDataSetsResponse } from "../models/list-data-sets-response.js";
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
  updateDataSetResponseSchema,
  type UpdateDataSetResponse,
} from "../models/update-data-set-response.js";
import {
  v1DataSetsRequestUpdateDataSetSchema,
  type V1DataSetsRequestUpdateDataSet,
} from "../models/v1-data-sets-request-update-data-set.js";
import { v1DataSetsRequestSchema, type V1DataSetsRequest } from "../models/v1-data-sets-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Datasets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Set
   *
   * @remarks
   * This operation creates a data set.
   *
   * @returns Success
   *
   * @throws {@link Datasets.CreateDataSetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataSet(
    request: Datasets.CreateDataSetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDataSetResponse, Datasets.CreateDataSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/data-sets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataSetResponseSchema },
        errorFactory: Datasets.CreateDataSetError,
      },
      options,
    );
  }

  /**
   * Delete Data Set
   *
   * @remarks
   * This operation deletes a data set.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DeleteDataSetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataSet(
    request: Datasets.DeleteDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Datasets.DeleteDataSetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Datasets.DeleteDataSetError,
      },
      options,
    );
  }

  /**
   * Get Data Set
   *
   * @remarks
   * This operation returns information about a data set.
   *
   * @returns Success
   *
   * @throws {@link Datasets.GetDataSetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDataSet(
    request: Datasets.GetDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSetResponse, Datasets.GetDataSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSetResponseSchema },
        errorFactory: Datasets.GetDataSetError,
      },
      options,
    );
  }

  /**
   * List Data Sets
   *
   * @remarks
   * This operation lists your data sets. When listing by origin OWNED, results are sorted by
   * CreatedAt in descending order. When listing by origin ENTITLED, there is no order.
   *
   * @returns Success
   *
   * @throws {@link Datasets.ListDataSetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDataSets(
    request: Datasets.ListDataSetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDataSetsResponse, Datasets.ListDataSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-sets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "origin", value: request.origin, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSetsResponseSchema },
        errorFactory: Datasets.ListDataSetsError,
      },
      options,
    );
  }

  /**
   * Update Data Set
   *
   * @remarks
   * This operation updates a data set.
   *
   * @returns Success
   *
   * @throws {@link Datasets.UpdateDataSetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDataSet(
    request: Datasets.UpdateDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataSetResponse, Datasets.UpdateDataSetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSetId", value: request.dataSetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsRequestUpdateDataSetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataSetResponseSchema },
        errorFactory: Datasets.UpdateDataSetError,
      },
      options,
    );
  }
}

export namespace Datasets {
  export type CreateDataSetRequest = {
    body?: V1DataSetsRequest;
  };

  export class CreateDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataSetError> = [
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

  export type DeleteDataSetRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
  };

  export class DeleteDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataSetError> = [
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

  export type GetDataSetRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
  };

  export class GetDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSetError> = [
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

  export type ListDataSetsRequest = {
    /** The maximum number of results returned by a single call. */
    maxResults?: number;
    /** The token value retrieved from a previous call to access the next page of results. */
    nextToken?: string;
    /**
     * A property that defines the data set as OWNED by the account (for providers) or ENTITLED to
     * the account (for subscribers).
     */
    origin?: string;
  };

  export class ListDataSetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSetsError> = [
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

  export type UpdateDataSetRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    body?: V1DataSetsRequestUpdateDataSet;
  };

  export class UpdateDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataSetError> = [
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
