import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataGrantsRequest = {
  /** The name of the data grant. */
  name: string;
  /** The distribution scope of the data grant. */
  grantDistributionScope: string;
  /** The Amazon Web Services account ID of the data grant receiver. */
  receiverPrincipal: string;
  /** The ID of the data set used to create the data grant. */
  sourceDataSetId: string;
  /** The timestamp of when access to the associated data set ends. */
  endsAt?: Date;
  /** The description of the data grant. */
  description?: string;
  /** The tags to add to the data grant. A tag is a key-value pair. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataGrantsRequestSchema: Schema<V1DataGrantsRequest> = s.object<V1DataGrantsRequest>(
  {
    name: s.string(),
    grantDistributionScope: s.string(),
    receiverPrincipal: s.string(),
    sourceDataSetId: s.string(),
    endsAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      grantDistributionScope: "GrantDistributionScope",
      receiverPrincipal: "ReceiverPrincipal",
      sourceDataSetId: "SourceDataSetId",
      endsAt: "EndsAt",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
