import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRevisionResponse = {
  /** The ARN for the revision. */
  arn?: string;
  /** An optional comment about the revision. */
  comment?: string;
  /** The date and time that the revision was created, in ISO 8601 format. */
  createdAt?: Date;
  /** The unique identifier for the data set associated with the data set revision. */
  dataSetId?: string;
  /**
   * To publish a revision to a data set in a product, the revision must first be finalized.
   * Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision
   * are complete. After it's in this read-only state, you can publish the revision to your
   * products. Finalized revisions can be published through the AWS Data Exchange console or the AWS
   * Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When
   * using the API, revisions are uniquely identified by their ARN.
   */
  finalized?: boolean;
  /** The unique identifier for the revision. */
  id?: string;
  /**
   * The revision ID of the owned revision corresponding to the entitled revision being viewed. This
   * parameter is returned when a revision owner is viewing the entitled copy of its owned revision.
   */
  sourceId?: string;
  /** The tags for the revision. */
  tags?: Record<string, string>;
  /** The date and time that the revision was last updated, in ISO 8601 format. */
  updatedAt?: Date;
  /**
   * A required comment to inform subscribers of the reason their access to the revision was
   * revoked.
   */
  revocationComment?: string;
  /** A status indicating that subscribers' access to the revision was revoked. */
  revoked?: boolean;
  /** The date and time that the revision was revoked, in ISO 8601 format. */
  revokedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRevisionResponseSchema: Schema<CreateRevisionResponse> = s.object<CreateRevisionResponse>(
  {
    arn: s.optional(s.string()),
    comment: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    dataSetId: s.optional(s.string()),
    finalized: s.optional(s.boolean()),
    id: s.optional(s.string()),
    sourceId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    updatedAt: s.optional(s.dateTime()),
    revocationComment: s.optional(s.string()),
    revoked: s.optional(s.boolean()),
    revokedAt: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      comment: "Comment",
      createdAt: "CreatedAt",
      dataSetId: "DataSetId",
      finalized: "Finalized",
      id: "Id",
      sourceId: "SourceId",
      tags: "Tags",
      updatedAt: "UpdatedAt",
      revocationComment: "RevocationComment",
      revoked: "Revoked",
      revokedAt: "RevokedAt",
    },
  },
  { additionalProperties: s.json() },
);
