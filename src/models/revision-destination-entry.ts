import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevisionDestinationEntry = {
  /** The Amazon S3 bucket that is the destination for the assets in the revision. */
  bucket: string;
  /**
   * A string representing the pattern for generated names of the individual assets in the revision.
   * For more information about key patterns, see Key patterns when exporting revisions.
   */
  keyPattern?: string;
  /** The unique identifier for the revision. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revisionDestinationEntrySchema: Schema<RevisionDestinationEntry> =
  s.object<RevisionDestinationEntry>(
    {
      bucket: s.string(),
      keyPattern: s.optional(s.string()),
      revisionId: s.string(),
      _keysMap: {
        bucket: "Bucket",
        keyPattern: "KeyPattern",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
