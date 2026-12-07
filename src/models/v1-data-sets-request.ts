import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRequest = {
  /** The type of asset that is added to a data set. */
  assetType: string;
  /** A description for the data set. This value can be up to 16,348 characters long. */
  description: string;
  /** The name of the data set. */
  name: string;
  /**
   * A data set tag is an optional label that you can assign to a data set when you create it. Each
   * tag consists of a key and an optional value, both of which you define. When you use tagging,
   * you can also use tag-based access control in IAM policies to control access to these data sets
   * and revisions.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRequestSchema: Schema<V1DataSetsRequest> = s.object<V1DataSetsRequest>(
  {
    assetType: s.string(),
    description: s.string(),
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      assetType: "AssetType",
      description: "Description",
      name: "Name",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
