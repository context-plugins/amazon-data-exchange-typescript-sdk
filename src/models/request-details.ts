import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createS3DataAccessFromS3BucketRequestDetailsSchema,
  type CreateS3DataAccessFromS3BucketRequestDetails,
} from "./create-s3-data-access-from-s3-bucket-request-details.js";
import {
  exportAssetToSignedUrlRequestDetailsSchema,
  type ExportAssetToSignedUrlRequestDetails,
} from "./export-asset-to-signed-url-request-details.js";
import {
  exportAssetsToS3RequestDetailsSchema,
  type ExportAssetsToS3RequestDetails,
} from "./export-assets-to-s3-request-details.js";
import {
  exportRevisionsToS3RequestDetailsSchema,
  type ExportRevisionsToS3RequestDetails,
} from "./export-revisions-to-s3-request-details.js";
import {
  importAssetFromApiGatewayApiRequestDetailsSchema,
  type ImportAssetFromApiGatewayApiRequestDetails,
} from "./import-asset-from-api-gateway-api-request-details.js";
import {
  importAssetFromSignedUrlRequestDetailsSchema,
  type ImportAssetFromSignedUrlRequestDetails,
} from "./import-asset-from-signed-url-request-details.js";
import {
  importAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
  type ImportAssetsFromLakeFormationTagPolicyRequestDetails,
} from "./import-assets-from-lake-formation-tag-policy-request-details.js";
import {
  importAssetsFromRedshiftDataSharesRequestDetailsSchema,
  type ImportAssetsFromRedshiftDataSharesRequestDetails,
} from "./import-assets-from-redshift-data-shares-request-details.js";
import {
  importAssetsFromS3RequestDetailsSchema,
  type ImportAssetsFromS3RequestDetails,
} from "./import-assets-from-s3-request-details.js";

export type RequestDetails = {
  exportAssetToSignedUrl?: ExportAssetToSignedUrlRequestDetails;
  exportAssetsToS3?: ExportAssetsToS3RequestDetails;
  exportRevisionsToS3?: ExportRevisionsToS3RequestDetails;
  importAssetFromSignedUrl?: ImportAssetFromSignedUrlRequestDetails;
  importAssetsFromS3?: ImportAssetsFromS3RequestDetails;
  importAssetsFromRedshiftDataShares?: ImportAssetsFromRedshiftDataSharesRequestDetails;
  importAssetFromApiGatewayApi?: ImportAssetFromApiGatewayApiRequestDetails;
  createS3DataAccessFromS3Bucket?: CreateS3DataAccessFromS3BucketRequestDetails;
  importAssetsFromLakeFormationTagPolicy?: ImportAssetsFromLakeFormationTagPolicyRequestDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestDetailsSchema: Schema<RequestDetails> = s.object<RequestDetails>(
  {
    exportAssetToSignedUrl: s.optional(s.lazy(() => exportAssetToSignedUrlRequestDetailsSchema)),
    exportAssetsToS3: s.optional(s.lazy(() => exportAssetsToS3RequestDetailsSchema)),
    exportRevisionsToS3: s.optional(s.lazy(() => exportRevisionsToS3RequestDetailsSchema)),
    importAssetFromSignedUrl: s.optional(s.lazy(() => importAssetFromSignedUrlRequestDetailsSchema)),
    importAssetsFromS3: s.optional(s.lazy(() => importAssetsFromS3RequestDetailsSchema)),
    importAssetsFromRedshiftDataShares: s.optional(
      s.lazy(() => importAssetsFromRedshiftDataSharesRequestDetailsSchema),
    ),
    importAssetFromApiGatewayApi: s.optional(s.lazy(() => importAssetFromApiGatewayApiRequestDetailsSchema)),
    createS3DataAccessFromS3Bucket: s.optional(
      s.lazy(() => createS3DataAccessFromS3BucketRequestDetailsSchema),
    ),
    importAssetsFromLakeFormationTagPolicy: s.optional(
      s.lazy(() => importAssetsFromLakeFormationTagPolicyRequestDetailsSchema),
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
