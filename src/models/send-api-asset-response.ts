import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendApiAssetResponse = {
  /** The response body from the underlying API tracked by the API asset. */
  body?: string;
  /** The response headers from the underlying API tracked by the API asset. */
  responseHeaders?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendApiAssetResponseSchema: Schema<SendApiAssetResponse> = s.object<SendApiAssetResponse>(
  {
    body: s.optional(s.string()),
    responseHeaders: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      body: "Body",
      responseHeaders: "ResponseHeaders",
    },
  },
  { additionalProperties: s.json() },
);
