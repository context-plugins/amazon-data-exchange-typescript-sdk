import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataUpdateRequestDetails = {
  /**
   * A datetime in the past when the data was updated. This typically means that the underlying
   * resource supporting the data set was updated.
   */
  dataUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataUpdateRequestDetailsSchema: Schema<DataUpdateRequestDetails> =
  s.object<DataUpdateRequestDetails>(
    {
      dataUpdatedAt: s.optional(s.dateTime()),
      _keysMap: {
        dataUpdatedAt: "DataUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
