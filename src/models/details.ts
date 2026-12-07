import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetSourceEntrySchema, type AssetSourceEntry } from "./asset-source-entry.js";
import {
  importAssetFromSignedUrlJobErrorDetailsSchema,
  type ImportAssetFromSignedUrlJobErrorDetails,
} from "./import-asset-from-signed-url-job-error-details.js";

export type Details = {
  importAssetFromSignedUrlJobErrorDetails?: ImportAssetFromSignedUrlJobErrorDetails;
  /** Details about the job error. */
  importAssetsFromS3JobErrorDetails?: AssetSourceEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailsSchema: Schema<Details> = s.object<Details>(
  {
    importAssetFromSignedUrlJobErrorDetails: s.optional(
      s.lazy(() => importAssetFromSignedUrlJobErrorDetailsSchema),
    ),
    importAssetsFromS3JobErrorDetails: s.optional(s.array(s.lazy(() => assetSourceEntrySchema))),
    _keysMap: {
      importAssetFromSignedUrlJobErrorDetails: "ImportAssetFromSignedUrlJobErrorDetails",
      importAssetsFromS3JobErrorDetails: "ImportAssetsFromS3JobErrorDetails",
    },
  },
  { additionalProperties: s.json() },
);
