import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRevisionsRequestUpdateRevision = {
  /** An optional comment about the revision. */
  comment?: string;
  /**
   * Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision
   * are complete. After it's in this read-only state, you can publish the revision to your
   * products.
   */
  finalized?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRevisionsRequestUpdateRevisionSchema: Schema<V1DataSetsRevisionsRequestUpdateRevision> =
  s.object<V1DataSetsRevisionsRequestUpdateRevision>(
    {
      comment: s.optional(s.string()),
      finalized: s.optional(s.boolean()),
      _keysMap: {
        comment: "Comment",
        finalized: "Finalized",
      },
    },
    { additionalProperties: s.json() },
  );
