import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiGatewayApiAsset = {
  /** The API description of the API asset. */
  apiDescription?: string;
  /** The API endpoint of the API asset. */
  apiEndpoint?: string;
  /** The unique identifier of the API asset. */
  apiId?: string;
  /** The API key of the API asset. */
  apiKey?: string;
  /** The API name of the API asset. */
  apiName?: string;
  /** The download URL of the API specification of the API asset. */
  apiSpecificationDownloadUrl?: string;
  /** The date and time that the upload URL expires, in ISO 8601 format. */
  apiSpecificationDownloadUrlExpiresAt?: Date;
  /** The protocol type of the API asset. */
  protocolType?: string;
  /** The stage of the API asset. */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiGatewayApiAssetSchema: Schema<ApiGatewayApiAsset> = s.object<ApiGatewayApiAsset>(
  {
    apiDescription: s.optional(s.string()),
    apiEndpoint: s.optional(s.string()),
    apiId: s.optional(s.string()),
    apiKey: s.optional(s.string()),
    apiName: s.optional(s.string()),
    apiSpecificationDownloadUrl: s.optional(s.string()),
    apiSpecificationDownloadUrlExpiresAt: s.optional(s.dateTime()),
    protocolType: s.optional(s.string()),
    stage: s.optional(s.string()),
    _keysMap: {
      apiDescription: "ApiDescription",
      apiEndpoint: "ApiEndpoint",
      apiId: "ApiId",
      apiKey: "ApiKey",
      apiName: "ApiName",
      apiSpecificationDownloadUrl: "ApiSpecificationDownloadUrl",
      apiSpecificationDownloadUrlExpiresAt: "ApiSpecificationDownloadUrlExpiresAt",
      protocolType: "ProtocolType",
      stage: "Stage",
    },
  },
  { additionalProperties: s.json() },
);
