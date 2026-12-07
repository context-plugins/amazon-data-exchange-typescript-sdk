import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3SnapshotAsset = {
  /** The size of the Amazon S3 object that is the object. */
  size: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3SnapshotAssetSchema: Schema<S3SnapshotAsset> = s.object<S3SnapshotAsset>(
  {
    size: s.float64(),
    _keysMap: {
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
