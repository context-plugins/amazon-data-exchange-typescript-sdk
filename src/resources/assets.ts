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
import { getAssetResponseSchema, type GetAssetResponse } from "../models/get-asset-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRevisionAssetsResponseSchema,
  type ListRevisionAssetsResponse,
} from "../models/list-revision-assets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateAssetResponseSchema, type UpdateAssetResponse } from "../models/update-asset-response.js";
import {
  v1DataSetsRevisionsAssetsAssetIdRequestSchema,
  type V1DataSetsRevisionsAssetsAssetIdRequest,
} from "../models/v1-data-sets-revisions-assets-asset-id-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Assets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Asset
   *
   * @remarks
   * This operation deletes an asset.
   *
   * @returns Success
   *
   * @throws {@link Assets.DeleteAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAsset(
    request: Assets.DeleteAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Assets.DeleteAssetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "AssetId", value: request.assetId, schema: s.string() },
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Assets.DeleteAssetError,
      },
      options,
    );
  }

  /**
   * Get Asset
   *
   * @remarks
   * This operation returns information about an asset.
   *
   * @returns Success
   *
   * @throws {@link Assets.GetAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAsset(
    request: Assets.GetAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssetResponse, Assets.GetAssetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "AssetId", value: request.assetId, schema: s.string() },
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetResponseSchema },
        errorFactory: Assets.GetAssetError,
      },
      options,
    );
  }

  /**
   * List Revision Assets
   *
   * @remarks
   * This operation lists a revision's assets sorted alphabetically in descending order.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListRevisionAssetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRevisionAssets(
    request: Assets.ListRevisionAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRevisionAssetsResponse, Assets.ListRevisionAssetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRevisionAssetsResponseSchema },
        errorFactory: Assets.ListRevisionAssetsError,
      },
      options,
    );
  }

  /**
   * Update Asset
   *
   * @remarks
   * This operation updates an asset.
   *
   * @returns Success
   *
   * @throws {@link Assets.UpdateAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAsset(
    request: Assets.UpdateAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssetResponse, Assets.UpdateAssetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "AssetId", value: request.assetId, schema: s.string() },
          { name: "DataSetId", value: request.dataSetId, schema: s.string() },
          { name: "RevisionId", value: request.revisionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DataSetsRevisionsAssetsAssetIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssetResponseSchema },
        errorFactory: Assets.UpdateAssetError,
      },
      options,
    );
  }
}

export namespace Assets {
  export type DeleteAssetRequest = {
    /** The unique identifier for an asset. */
    assetId: string;
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
  };

  export class DeleteAssetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetError> = [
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

  export type GetAssetRequest = {
    /** The unique identifier for an asset. */
    assetId: string;
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
  };

  export class GetAssetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetError> = [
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

  export type ListRevisionAssetsRequest = {
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
    /** The maximum number of results returned by a single call. */
    maxResults?: number;
    /** The token value retrieved from a previous call to access the next page of results. */
    nextToken?: string;
  };

  export class ListRevisionAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRevisionAssetsError> = [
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

  export type UpdateAssetRequest = {
    /** The unique identifier for an asset. */
    assetId: string;
    /** The unique identifier for a data set. */
    dataSetId: string;
    /** The unique identifier for a revision. */
    revisionId: string;
    body?: V1DataSetsRevisionsAssetsAssetIdRequest;
  };

  export class UpdateAssetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetError> = [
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
