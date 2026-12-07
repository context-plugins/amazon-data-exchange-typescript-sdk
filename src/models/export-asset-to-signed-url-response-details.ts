import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportAssetToSignedUrlResponseDetails = {
  /** The unique identifier for the asset associated with this export job. */
  assetId: string;
  /** The unique identifier for the data set associated with this export job. */
  dataSetId: string;
  /** The unique identifier for the revision associated with this export response. */
  revisionId: string;
  /** The signed URL for the export request. */
  signedUrl?: string;
  /** The date and time that the signed URL expires, in ISO 8601 format. */
  signedUrlExpiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportAssetToSignedUrlResponseDetailsSchema: Schema<ExportAssetToSignedUrlResponseDetails> =
  s.object<ExportAssetToSignedUrlResponseDetails>(
    {
      assetId: s.string(),
      dataSetId: s.string(),
      revisionId: s.string(),
      signedUrl: s.optional(s.string()),
      signedUrlExpiresAt: s.optional(s.dateTime()),
      _keysMap: {
        assetId: "AssetId",
        dataSetId: "DataSetId",
        revisionId: "RevisionId",
        signedUrl: "SignedUrl",
        signedUrlExpiresAt: "SignedUrlExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
