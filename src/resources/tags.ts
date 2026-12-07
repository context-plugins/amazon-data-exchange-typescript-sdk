import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * This operation lists the tags on the resource.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Tags.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * This operation tags a resource.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise<string, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * This operation removes one or more tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDataExchangeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise<string, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type ListTagsForResourceRequest = {
    /** An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. */
    resourceArn: string;
  };

  export type TagResourceRequest = {
    /** An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export type UntagResourceRequest = {
    /** An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. */
    resourceArn: string;
    /** The key tags. */
    tagKeys: string[];
  };
}
