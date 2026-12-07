import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AssetConfiguration = {
  /** The tags to be applied to assets created by the job. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetConfigurationSchema: Schema<AssetConfiguration> = s.object<AssetConfiguration>(
  {
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
