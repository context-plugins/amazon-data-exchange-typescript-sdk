import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsKeyToGrantSchema, type KmsKeyToGrant } from "./kms-key-to-grant.js";

export type S3DataAccessAssetSourceEntry = {
  /** The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access. */
  bucket: string;
  /** Organizes Amazon S3 asset key prefixes stored in an Amazon S3 bucket. */
  keyPrefixes?: string[];
  /** The keys used to create the Amazon S3 data access. */
  keys?: string[];
  /**
   * List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3
   * objects being shared in this S3 Data Access asset.
   */
  kmsKeysToGrant?: KmsKeyToGrant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataAccessAssetSourceEntrySchema: Schema<S3DataAccessAssetSourceEntry> =
  s.object<S3DataAccessAssetSourceEntry>(
    {
      bucket: s.string(),
      keyPrefixes: s.optional(s.array(s.string())),
      keys: s.optional(s.array(s.string())),
      kmsKeysToGrant: s.optional(s.array(s.lazy(() => kmsKeyToGrantSchema))),
      _keysMap: {
        bucket: "Bucket",
        keyPrefixes: "KeyPrefixes",
        keys: "Keys",
        kmsKeysToGrant: "KmsKeysToGrant",
      },
    },
    { additionalProperties: s.json() },
  );
