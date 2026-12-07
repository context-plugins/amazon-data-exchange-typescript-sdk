import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetSourceEntry = {
  /** The Amazon S3 bucket that's part of the source of the asset. */
  bucket: string;
  /** The name of the object in Amazon S3 for the asset. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetSourceEntrySchema: Schema<AssetSourceEntry> = s.object<AssetSourceEntry>(
  {
    bucket: s.string(),
    key: s.string(),
    _keysMap: {
      bucket: "Bucket",
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
