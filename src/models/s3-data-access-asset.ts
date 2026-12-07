import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsKeyToGrantSchema, type KmsKeyToGrant } from "./kms-key-to-grant.js";

export type S3DataAccessAsset = {
  /** The Amazon S3 bucket hosting data to be shared in the S3 data access. */
  bucket: string;
  /** The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access. */
  keyPrefixes?: string[];
  /** S3 keys made available using this asset. */
  keys?: string[];
  /**
   * The automatically-generated bucket-style alias for your Amazon S3 Access Point. Customers can
   * access their entitled data using the S3 Access Point alias.
   */
  s3AccessPointAlias?: string;
  /**
   * The ARN for your Amazon S3 Access Point. Customers can also access their entitled data using
   * the S3 Access Point ARN.
   */
  s3AccessPointArn?: string;
  /**
   * List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3
   * objects being shared in this S3 Data Access asset. Providers must include all AWS KMS keys used
   * to encrypt these shared S3 objects.
   */
  kmsKeysToGrant?: KmsKeyToGrant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataAccessAssetSchema: Schema<S3DataAccessAsset> = s.object<S3DataAccessAsset>(
  {
    bucket: s.string(),
    keyPrefixes: s.optional(s.array(s.string())),
    keys: s.optional(s.array(s.string())),
    s3AccessPointAlias: s.optional(s.string()),
    s3AccessPointArn: s.optional(s.string()),
    kmsKeysToGrant: s.optional(s.array(s.lazy(() => kmsKeyToGrantSchema))),
    _keysMap: {
      bucket: "Bucket",
      keyPrefixes: "KeyPrefixes",
      keys: "Keys",
      s3AccessPointAlias: "S3AccessPointAlias",
      s3AccessPointArn: "S3AccessPointArn",
      kmsKeysToGrant: "KmsKeysToGrant",
    },
  },
  { additionalProperties: s.json() },
);
