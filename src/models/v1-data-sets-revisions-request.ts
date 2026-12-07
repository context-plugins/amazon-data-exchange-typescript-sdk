import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRevisionsRequest = {
  /** An optional comment about the revision. */
  comment?: string;
  /**
   * A revision tag is an optional label that you can assign to a revision when you create it. Each
   * tag consists of a key and an optional value, both of which you define. When you use tagging,
   * you can also use tag-based access control in IAM policies to control access to these data sets
   * and revisions.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRevisionsRequestSchema: Schema<V1DataSetsRevisionsRequest> =
  s.object<V1DataSetsRevisionsRequest>(
    {
      comment: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        comment: "Comment",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
