import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftDataShareAssetSourceEntry = {
  /** The Amazon Resource Name (ARN) of the datashare asset. */
  dataShareArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDataShareAssetSourceEntrySchema: Schema<RedshiftDataShareAssetSourceEntry> =
  s.object<RedshiftDataShareAssetSourceEntry>(
    {
      dataShareArn: s.string(),
      _keysMap: {
        dataShareArn: "DataShareArn",
      },
    },
    { additionalProperties: s.json() },
  );
