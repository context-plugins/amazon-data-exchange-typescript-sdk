import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoExportRevisionDestinationEntry = {
  /** The Amazon S3 bucket that is the destination for the event action. */
  bucket: string;
  /**
   * A string representing the pattern for generated names of the individual assets in the revision.
   * For more information about key patterns, see Key patterns when exporting revisions.
   */
  keyPattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoExportRevisionDestinationEntrySchema: Schema<AutoExportRevisionDestinationEntry> =
  s.object<AutoExportRevisionDestinationEntry>(
    {
      bucket: s.string(),
      keyPattern: s.optional(s.string()),
      _keysMap: {
        bucket: "Bucket",
        keyPattern: "KeyPattern",
      },
    },
    { additionalProperties: s.json() },
  );
