import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportAssetToSignedUrlRequestDetails = {
  /** The unique identifier for the asset that is exported to a signed URL. */
  assetId: string;
  /** The unique identifier for the data set associated with this export job. */
  dataSetId: string;
  /** The unique identifier for the revision associated with this export request. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportAssetToSignedUrlRequestDetailsSchema: Schema<ExportAssetToSignedUrlRequestDetails> =
  s.object<ExportAssetToSignedUrlRequestDetails>(
    {
      assetId: s.string(),
      dataSetId: s.string(),
      revisionId: s.string(),
      _keysMap: {
        assetId: "AssetId",
        dataSetId: "DataSetId",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
