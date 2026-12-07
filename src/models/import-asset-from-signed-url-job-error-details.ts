import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportAssetFromSignedUrlJobErrorDetails = {
  /** Details about the job error. */
  assetName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetFromSignedUrlJobErrorDetailsSchema: Schema<ImportAssetFromSignedUrlJobErrorDetails> =
  s.object<ImportAssetFromSignedUrlJobErrorDetails>(
    {
      assetName: s.string(),
      _keysMap: {
        assetName: "AssetName",
      },
    },
    { additionalProperties: s.json() },
  );
