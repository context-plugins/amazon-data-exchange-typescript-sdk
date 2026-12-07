import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportAssetFromSignedUrlResponseDetails = {
  /** The name for the asset associated with this import job. */
  assetName: string;
  /** The unique identifier for the data set associated with this import job. */
  dataSetId: string;
  /**
   * The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that
   * location.
   */
  md5Hash?: string;
  /** The unique identifier for the revision associated with this import response. */
  revisionId: string;
  /** The signed URL. */
  signedUrl?: string;
  /** The time and date at which the signed URL expires, in ISO 8601 format. */
  signedUrlExpiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetFromSignedUrlResponseDetailsSchema: Schema<ImportAssetFromSignedUrlResponseDetails> =
  s.object<ImportAssetFromSignedUrlResponseDetails>(
    {
      assetName: s.string(),
      dataSetId: s.string(),
      md5Hash: s.optional(s.string()),
      revisionId: s.string(),
      signedUrl: s.optional(s.string()),
      signedUrlExpiresAt: s.optional(s.dateTime()),
      _keysMap: {
        assetName: "AssetName",
        dataSetId: "DataSetId",
        md5Hash: "Md5Hash",
        revisionId: "RevisionId",
        signedUrl: "SignedUrl",
        signedUrlExpiresAt: "SignedUrlExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
