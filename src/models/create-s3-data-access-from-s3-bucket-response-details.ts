import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DataAccessAssetSourceEntrySchema,
  type S3DataAccessAssetSourceEntry,
} from "./s3-data-access-asset-source-entry.js";

export type CreateS3DataAccessFromS3BucketResponseDetails = {
  assetSource: S3DataAccessAssetSourceEntry;
  /** The unique identifier for this data set. */
  dataSetId: string;
  /** The unique identifier for the revision. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createS3DataAccessFromS3BucketResponseDetailsSchema: Schema<CreateS3DataAccessFromS3BucketResponseDetails> =
  s.object<CreateS3DataAccessFromS3BucketResponseDetails>(
    {
      assetSource: s3DataAccessAssetSourceEntrySchema,
      dataSetId: s.string(),
      revisionId: s.string(),
      _keysMap: {
        assetSource: "AssetSource",
        dataSetId: "DataSetId",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
