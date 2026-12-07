import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRequestUpdateDataSet = {
  /** The description for the data set. */
  description?: string;
  /** The name of the data set. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRequestUpdateDataSetSchema: Schema<V1DataSetsRequestUpdateDataSet> =
  s.object<V1DataSetsRequestUpdateDataSet>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
