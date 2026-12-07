import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportAssetFromApiGatewayApiResponseDetails = {
  /** The API description. */
  apiDescription?: string;
  /** The API ID. */
  apiId: string;
  /** The API key. */
  apiKey?: string;
  /** The API name. */
  apiName: string;
  /**
   * The Base64-encoded Md5 hash for the API asset, used to ensure the integrity of the API at that
   * location.
   */
  apiSpecificationMd5Hash: string;
  /** The upload URL of the API specification. */
  apiSpecificationUploadUrl: string;
  /** The date and time that the upload URL expires, in ISO 8601 format. */
  apiSpecificationUploadUrlExpiresAt: Date;
  /** The data set ID. */
  dataSetId: string;
  /** The protocol type. */
  protocolType: string;
  /** The revision ID. */
  revisionId: string;
  /** The API stage. */
  stage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetFromApiGatewayApiResponseDetailsSchema: Schema<ImportAssetFromApiGatewayApiResponseDetails> =
  s.object<ImportAssetFromApiGatewayApiResponseDetails>(
    {
      apiDescription: s.optional(s.string()),
      apiId: s.string(),
      apiKey: s.optional(s.string()),
      apiName: s.string(),
      apiSpecificationMd5Hash: s.string(),
      apiSpecificationUploadUrl: s.string(),
      apiSpecificationUploadUrlExpiresAt: s.dateTime(),
      dataSetId: s.string(),
      protocolType: s.string(),
      revisionId: s.string(),
      stage: s.string(),
      _keysMap: {
        apiDescription: "ApiDescription",
        apiId: "ApiId",
        apiKey: "ApiKey",
        apiName: "ApiName",
        apiSpecificationMd5Hash: "ApiSpecificationMd5Hash",
        apiSpecificationUploadUrl: "ApiSpecificationUploadUrl",
        apiSpecificationUploadUrlExpiresAt: "ApiSpecificationUploadUrlExpiresAt",
        dataSetId: "DataSetId",
        protocolType: "ProtocolType",
        revisionId: "RevisionId",
        stage: "Stage",
      },
    },
    { additionalProperties: s.json() },
  );
