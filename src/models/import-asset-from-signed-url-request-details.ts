import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportAssetFromSignedUrlRequestDetails = {
  /**
   * The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the
   * asset name.
   */
  assetName: string;
  /** The unique identifier for the data set associated with this import job. */
  dataSetId: string;
  /**
   * The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that
   * location.
   */
  md5Hash: string;
  /** The unique identifier for the revision associated with this import request. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetFromSignedUrlRequestDetailsSchema: Schema<ImportAssetFromSignedUrlRequestDetails> =
  s.object<ImportAssetFromSignedUrlRequestDetails>(
    {
      assetName: s.string(),
      dataSetId: s.string(),
      md5Hash: s.string(),
      revisionId: s.string(),
      _keysMap: {
        assetName: "AssetName",
        dataSetId: "DataSetId",
        md5Hash: "Md5Hash",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
