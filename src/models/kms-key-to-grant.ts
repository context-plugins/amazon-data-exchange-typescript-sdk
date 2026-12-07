import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsKeyToGrant = {
  /**
   * The AWS KMS CMK (Key Management System Customer Managed Key) used to encrypt S3 objects in the
   * shared S3 Bucket. AWS Data exchange will create a KMS grant for each subscriber to allow them
   * to access and decrypt their entitled data that is encrypted using this KMS key specified.
   */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsKeyToGrantSchema: Schema<KmsKeyToGrant> = s.object<KmsKeyToGrant>(
  {
    kmsKeyArn: s.string(),
    _keysMap: {
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
