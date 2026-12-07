import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiGatewayApiAssetSchema, type ApiGatewayApiAsset } from "./api-gateway-api-asset.js";
import {
  lakeFormationDataPermissionAssetSchema,
  type LakeFormationDataPermissionAsset,
} from "./lake-formation-data-permission-asset.js";
import { redshiftDataShareAssetSchema, type RedshiftDataShareAsset } from "./redshift-data-share-asset.js";
import { s3DataAccessAssetSchema, type S3DataAccessAsset } from "./s3-data-access-asset.js";
import { s3SnapshotAssetSchema, type S3SnapshotAsset } from "./s3-snapshot-asset.js";

export type AssetDetails = {
  s3SnapshotAsset?: S3SnapshotAsset;
  redshiftDataShareAsset?: RedshiftDataShareAsset;
  apiGatewayApiAsset?: ApiGatewayApiAsset;
  s3DataAccessAsset?: S3DataAccessAsset;
  lakeFormationDataPermissionAsset?: LakeFormationDataPermissionAsset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetDetailsSchema: Schema<AssetDetails> = s.object<AssetDetails>(
  {
    s3SnapshotAsset: s.optional(s.lazy(() => s3SnapshotAssetSchema)),
    redshiftDataShareAsset: s.optional(s.lazy(() => redshiftDataShareAssetSchema)),
    apiGatewayApiAsset: s.optional(s.lazy(() => apiGatewayApiAssetSchema)),
    s3DataAccessAsset: s.optional(s.lazy(() => s3DataAccessAssetSchema)),
    lakeFormationDataPermissionAsset: s.optional(s.lazy(() => lakeFormationDataPermissionAssetSchema)),
    _keysMap: {
      s3SnapshotAsset: "S3SnapshotAsset",
      redshiftDataShareAsset: "RedshiftDataShareAsset",
      apiGatewayApiAsset: "ApiGatewayApiAsset",
      s3DataAccessAsset: "S3DataAccessAsset",
      lakeFormationDataPermissionAsset: "LakeFormationDataPermissionAsset",
    },
  },
  { additionalProperties: s.json() },
);
