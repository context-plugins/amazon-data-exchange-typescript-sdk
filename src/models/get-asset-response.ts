import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetDetailsSchema, type AssetDetails } from "./asset-details.js";

export type GetAssetResponse = {
  /** The ARN for the asset. */
  arn?: string;
  assetDetails?: AssetDetails;
  /** The type of asset that is added to a data set. */
  assetType?: string;
  /** The date and time that the asset was created, in ISO 8601 format. */
  createdAt?: Date;
  /** The unique identifier for the data set associated with this asset. */
  dataSetId?: string;
  /** The unique identifier for the asset. */
  id?: string;
  /**
   * The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the
   * asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3
   * object key. When importing from Amazon API Gateway API, the API name is used as the asset name.
   * When importing from Amazon Redshift, the datashare name is used as the asset name. When
   * importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag
   * policy" or "Table(s) included in the LF-tag policy" are used as the asset name.
   */
  name?: string;
  /** The unique identifier for the revision associated with this asset. */
  revisionId?: string;
  /**
   * The asset ID of the owned asset corresponding to the entitled asset being viewed. This
   * parameter is returned when an asset owner is viewing the entitled copy of its owned asset.
   */
  sourceId?: string;
  /** The tags for the asset. */
  tags?: Record<string, string>;
  /** The date and time that the asset was last updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssetResponseSchema: Schema<GetAssetResponse> = s.object<GetAssetResponse>(
  {
    arn: s.optional(s.string()),
    assetDetails: s.optional(s.lazy(() => assetDetailsSchema)),
    assetType: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    dataSetId: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    revisionId: s.optional(s.string()),
    sourceId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      assetDetails: "AssetDetails",
      assetType: "AssetType",
      createdAt: "CreatedAt",
      dataSetId: "DataSetId",
      id: "Id",
      name: "Name",
      revisionId: "RevisionId",
      sourceId: "SourceId",
      tags: "Tags",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
