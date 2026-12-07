import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createS3DataAccessFromS3BucketResponseDetailsSchema,
  type CreateS3DataAccessFromS3BucketResponseDetails,
} from "./create-s3-data-access-from-s3-bucket-response-details.js";
import {
  exportAssetToSignedUrlResponseDetailsSchema,
  type ExportAssetToSignedUrlResponseDetails,
} from "./export-asset-to-signed-url-response-details.js";
import {
  exportAssetsToS3ResponseDetailsSchema,
  type ExportAssetsToS3ResponseDetails,
} from "./export-assets-to-s3-response-details.js";
import {
  exportRevisionsToS3ResponseDetailsSchema,
  type ExportRevisionsToS3ResponseDetails,
} from "./export-revisions-to-s3-response-details.js";
import {
  importAssetFromApiGatewayApiResponseDetailsSchema,
  type ImportAssetFromApiGatewayApiResponseDetails,
} from "./import-asset-from-api-gateway-api-response-details.js";
import {
  importAssetFromSignedUrlResponseDetailsSchema,
  type ImportAssetFromSignedUrlResponseDetails,
} from "./import-asset-from-signed-url-response-details.js";
import {
  importAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
  type ImportAssetsFromLakeFormationTagPolicyResponseDetails,
} from "./import-assets-from-lake-formation-tag-policy-response-details.js";
import {
  importAssetsFromRedshiftDataSharesResponseDetailsSchema,
  type ImportAssetsFromRedshiftDataSharesResponseDetails,
} from "./import-assets-from-redshift-data-shares-response-details.js";
import {
  importAssetsFromS3ResponseDetailsSchema,
  type ImportAssetsFromS3ResponseDetails,
} from "./import-assets-from-s3-response-details.js";

export type ResponseDetails = {
  exportAssetToSignedUrl?: ExportAssetToSignedUrlResponseDetails;
  exportAssetsToS3?: ExportAssetsToS3ResponseDetails;
  exportRevisionsToS3?: ExportRevisionsToS3ResponseDetails;
  importAssetFromSignedUrl?: ImportAssetFromSignedUrlResponseDetails;
  importAssetsFromS3?: ImportAssetsFromS3ResponseDetails;
  importAssetsFromRedshiftDataShares?: ImportAssetsFromRedshiftDataSharesResponseDetails;
  importAssetFromApiGatewayApi?: ImportAssetFromApiGatewayApiResponseDetails;
  createS3DataAccessFromS3Bucket?: CreateS3DataAccessFromS3BucketResponseDetails;
  importAssetsFromLakeFormationTagPolicy?: ImportAssetsFromLakeFormationTagPolicyResponseDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseDetailsSchema: Schema<ResponseDetails> = s.object<ResponseDetails>(
  {
    exportAssetToSignedUrl: s.optional(s.lazy(() => exportAssetToSignedUrlResponseDetailsSchema)),
    exportAssetsToS3: s.optional(s.lazy(() => exportAssetsToS3ResponseDetailsSchema)),
    exportRevisionsToS3: s.optional(s.lazy(() => exportRevisionsToS3ResponseDetailsSchema)),
    importAssetFromSignedUrl: s.optional(s.lazy(() => importAssetFromSignedUrlResponseDetailsSchema)),
    importAssetsFromS3: s.optional(s.lazy(() => importAssetsFromS3ResponseDetailsSchema)),
    importAssetsFromRedshiftDataShares: s.optional(
      s.lazy(() => importAssetsFromRedshiftDataSharesResponseDetailsSchema),
    ),
    importAssetFromApiGatewayApi: s.optional(s.lazy(() => importAssetFromApiGatewayApiResponseDetailsSchema)),
    createS3DataAccessFromS3Bucket: s.optional(
      s.lazy(() => createS3DataAccessFromS3BucketResponseDetailsSchema),
    ),
    importAssetsFromLakeFormationTagPolicy: s.optional(
      s.lazy(() => importAssetsFromLakeFormationTagPolicyResponseDetailsSchema),
    ),
    _keysMap: {
      exportAssetToSignedUrl: "ExportAssetToSignedUrl",
      exportAssetsToS3: "ExportAssetsToS3",
      exportRevisionsToS3: "ExportRevisionsToS3",
      importAssetFromSignedUrl: "ImportAssetFromSignedUrl",
      importAssetsFromS3: "ImportAssetsFromS3",
      importAssetsFromRedshiftDataShares: "ImportAssetsFromRedshiftDataShares",
      importAssetFromApiGatewayApi: "ImportAssetFromApiGatewayApi",
      createS3DataAccessFromS3Bucket: "CreateS3DataAccessFromS3Bucket",
      importAssetsFromLakeFormationTagPolicy: "ImportAssetsFromLakeFormationTagPolicy",
    },
  },
  { additionalProperties: s.json() },
);
