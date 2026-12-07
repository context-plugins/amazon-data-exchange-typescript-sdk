import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftDataShareAsset = {
  /** The Amazon Resource Name (ARN) of the datashare asset. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDataShareAssetSchema: Schema<RedshiftDataShareAsset> = s.object<RedshiftDataShareAsset>(
  {
    arn: s.string(),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
