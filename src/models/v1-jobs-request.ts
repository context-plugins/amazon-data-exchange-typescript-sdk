import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetConfigurationSchema, type AssetConfiguration } from "./asset-configuration.js";
import { requestDetailsSchema, type RequestDetails } from "./request-details.js";

export type V1JobsRequest = {
  assetConfiguration?: AssetConfiguration;
  details: RequestDetails;
  /** The type of job to be created. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1JobsRequestSchema: Schema<V1JobsRequest> = s.object<V1JobsRequest>(
  {
    assetConfiguration: s.optional(s.lazy(() => assetConfigurationSchema)),
    details: requestDetailsSchema,
    type: s.string(),
    _keysMap: {
      assetConfiguration: "AssetConfiguration",
      details: "Details",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
