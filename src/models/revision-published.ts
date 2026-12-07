import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevisionPublished = {
  /** The data set ID of the published revision. */
  dataSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revisionPublishedSchema: Schema<RevisionPublished> = s.object<RevisionPublished>(
  {
    dataSetId: s.string(),
    _keysMap: {
      dataSetId: "DataSetId",
    },
  },
  { additionalProperties: s.json() },
);
