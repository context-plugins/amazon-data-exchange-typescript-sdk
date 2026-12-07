import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprecationRequestDetails = {
  /** A datetime in the future when the data set will be deprecated. */
  deprecationAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprecationRequestDetailsSchema: Schema<DeprecationRequestDetails> =
  s.object<DeprecationRequestDetails>(
    {
      deprecationAt: s.dateTime(),
      _keysMap: {
        deprecationAt: "DeprecationAt",
      },
    },
    { additionalProperties: s.json() },
  );
