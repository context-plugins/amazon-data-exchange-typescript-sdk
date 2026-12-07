import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportAssetFromApiGatewayApiRequestDetails = {
  /** The API description. Markdown supported. */
  apiDescription?: string;
  /** The API Gateway API ID. */
  apiId: string;
  /** The API Gateway API key. */
  apiKey?: string;
  /** The API name. */
  apiName: string;
  /**
   * The Base64-encoded MD5 hash of the OpenAPI 3.0 JSON API specification file. It is used to
   * ensure the integrity of the file.
   */
  apiSpecificationMd5Hash: string;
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

export const importAssetFromApiGatewayApiRequestDetailsSchema: Schema<ImportAssetFromApiGatewayApiRequestDetails> =
  s.object<ImportAssetFromApiGatewayApiRequestDetails>(
    {
      apiDescription: s.optional(s.string()),
      apiId: s.string(),
      apiKey: s.optional(s.string()),
      apiName: s.string(),
      apiSpecificationMd5Hash: s.string(),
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
        dataSetId: "DataSetId",
        protocolType: "ProtocolType",
        revisionId: "RevisionId",
        stage: "Stage",
      },
    },
    { additionalProperties: s.json() },
  );
