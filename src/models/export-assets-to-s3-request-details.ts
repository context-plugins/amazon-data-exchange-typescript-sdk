import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetDestinationEntrySchema, type AssetDestinationEntry } from "./asset-destination-entry.js";
import {
  exportServerSideEncryptionSchema,
  type ExportServerSideEncryption,
} from "./export-server-side-encryption.js";

export type ExportAssetsToS3RequestDetails = {
  /** The destination for the asset. */
  assetDestinations: AssetDestinationEntry[];
  /** The unique identifier for the data set associated with this export job. */
  dataSetId: string;
  encryption?: ExportServerSideEncryption;
  /** The unique identifier for the revision associated with this export request. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportAssetsToS3RequestDetailsSchema: Schema<ExportAssetsToS3RequestDetails> =
  s.object<ExportAssetsToS3RequestDetails>(
    {
      assetDestinations: s.array(s.lazy(() => assetDestinationEntrySchema)),
      dataSetId: s.string(),
      encryption: s.optional(s.lazy(() => exportServerSideEncryptionSchema)),
      revisionId: s.string(),
      _keysMap: {
        assetDestinations: "AssetDestinations",
        dataSetId: "DataSetId",
        encryption: "Encryption",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
