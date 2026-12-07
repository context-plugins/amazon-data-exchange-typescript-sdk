import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OriginDetails = {
  /** The product ID of the origin of the data set. */
  productId?: string;
  /** The ID of the data grant. */
  dataGrantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const originDetailsSchema: Schema<OriginDetails> = s.object<OriginDetails>(
  {
    productId: s.optional(s.string()),
    dataGrantId: s.optional(s.string()),
    _keysMap: {
      productId: "ProductId",
      dataGrantId: "DataGrantId",
    },
  },
  { additionalProperties: s.json() },
);
