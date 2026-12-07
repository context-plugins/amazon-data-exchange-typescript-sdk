import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetDestinationEntry = {
  /** The unique identifier for the asset. */
  assetId: string;
  /** The Amazon S3 bucket that is the destination for the asset. */
  bucket: string;
  /** The name of the object in Amazon S3 for the asset. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetDestinationEntrySchema: Schema<AssetDestinationEntry> = s.object<AssetDestinationEntry>(
  {
    assetId: s.string(),
    bucket: s.string(),
    key: s.optional(s.string()),
    _keysMap: {
      assetId: "AssetId",
      bucket: "Bucket",
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
