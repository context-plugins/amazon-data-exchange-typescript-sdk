import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftDataShareAssetSourceEntrySchema,
  type RedshiftDataShareAssetSourceEntry,
} from "./redshift-data-share-asset-source-entry.js";

export type ImportAssetsFromRedshiftDataSharesResponseDetails = {
  /** A list of Amazon Redshift datashare asset sources. */
  assetSources: RedshiftDataShareAssetSourceEntry[];
  /** The unique identifier for the data set associated with this import job. */
  dataSetId: string;
  /** The unique identifier for the revision associated with this import job. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetsFromRedshiftDataSharesResponseDetailsSchema: Schema<ImportAssetsFromRedshiftDataSharesResponseDetails> =
  s.object<ImportAssetsFromRedshiftDataSharesResponseDetails>(
    {
      assetSources: s.array(s.lazy(() => redshiftDataShareAssetSourceEntrySchema)),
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
