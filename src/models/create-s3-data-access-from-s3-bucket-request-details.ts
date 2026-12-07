import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DataAccessAssetSourceEntrySchema,
  type S3DataAccessAssetSourceEntry,
} from "./s3-data-access-asset-source-entry.js";

export type CreateS3DataAccessFromS3BucketRequestDetails = {
  assetSource: S3DataAccessAssetSourceEntry;
  /**
   * The unique identifier for the data set associated with the creation of this Amazon S3 data
   * access.
   */
  dataSetId: string;
  /** The unique identifier for a revision. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createS3DataAccessFromS3BucketRequestDetailsSchema: Schema<CreateS3DataAccessFromS3BucketRequestDetails> =
  s.object<CreateS3DataAccessFromS3BucketRequestDetails>(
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
