import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportServerSideEncryption = {
  /**
   * The Amazon Resource Name (ARN) of the AWS KMS key you want to use to encrypt the Amazon S3
   * objects. This parameter is required if you choose aws:kms as an encryption type.
   */
  kmsKeyArn?: string;
  /** The type of server side encryption used for encrypting the objects in Amazon S3. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportServerSideEncryptionSchema: Schema<ExportServerSideEncryption> =
  s.object<ExportServerSideEncryption>(
    {
      kmsKeyArn: s.optional(s.string()),
      type: s.string(),
      _keysMap: {
        kmsKeyArn: "KmsKeyArn",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
