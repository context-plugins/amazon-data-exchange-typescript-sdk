import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originDetailsSchema, type OriginDetails } from "./origin-details.js";

export type CreateDataSetResponse = {
  /** The ARN for the data set. */
  arn?: string;
  /** The type of asset that is added to a data set. */
  assetType?: string;
  /** The date and time that the data set was created, in ISO 8601 format. */
  createdAt?: Date;
  /** The description for the data set. */
  description?: string;
  /** The unique identifier for the data set. */
  id?: string;
  /** The name of the data set. */
  name?: string;
  /**
   * A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the
   * account (for subscribers).
   */
  origin?: string;
  originDetails?: OriginDetails;
  /**
   * The data set ID of the owned data set corresponding to the entitled data set being viewed. This
   * parameter is returned when a data set owner is viewing the entitled copy of its owned data set.
   */
  sourceId?: string;
  /** The tags for the data set. */
  tags?: Record<string, string>;
  /** The date and time that the data set was last updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataSetResponseSchema: Schema<CreateDataSetResponse> = s.object<CreateDataSetResponse>(
  {
    arn: s.optional(s.string()),
    assetType: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    origin: s.optional(s.string()),
    originDetails: s.optional(s.lazy(() => originDetailsSchema)),
    sourceId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      assetType: "AssetType",
      createdAt: "CreatedAt",
      description: "Description",
      id: "Id",
      name: "Name",
      origin: "Origin",
      originDetails: "OriginDetails",
      sourceId: "SourceId",
      tags: "Tags",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
