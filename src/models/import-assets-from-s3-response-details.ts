import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetSourceEntrySchema, type AssetSourceEntry } from "./asset-source-entry.js";

export type ImportAssetsFromS3ResponseDetails = {
  /** Is a list of Amazon S3 bucket and object key pairs. */
  assetSources: AssetSourceEntry[];
  /** The unique identifier for the data set associated with this import job. */
  dataSetId: string;
  /** The unique identifier for the revision associated with this import response. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetsFromS3ResponseDetailsSchema: Schema<ImportAssetsFromS3ResponseDetails> =
  s.object<ImportAssetsFromS3ResponseDetails>(
    {
      assetSources: s.array(s.lazy(() => assetSourceEntrySchema)),
      dataSetId: s.string(),
      revisionId: s.string(),
      _keysMap: {
        assetSources: "AssetSources",
        dataSetId: "DataSetId",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
