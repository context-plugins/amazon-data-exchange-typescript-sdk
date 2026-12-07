import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRevisionsAssetsAssetIdRequest = {
  /**
   * The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the
   * asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3
   * object key. When importing from Amazon API Gateway API, the API name is used as the asset name.
   * When importing from Amazon Redshift, the datashare name is used as the asset name. When
   * importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag
   * policy" or "Table(s) included in LF-tag policy" are used as the name.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRevisionsAssetsAssetIdRequestSchema: Schema<V1DataSetsRevisionsAssetsAssetIdRequest> =
  s.object<V1DataSetsRevisionsAssetsAssetIdRequest>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
