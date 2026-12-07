import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoExportRevisionDestinationEntrySchema,
  type AutoExportRevisionDestinationEntry,
} from "./auto-export-revision-destination-entry.js";
import {
  exportServerSideEncryptionSchema,
  type ExportServerSideEncryption,
} from "./export-server-side-encryption.js";

export type AutoExportRevisionToS3RequestDetails = {
  encryption?: ExportServerSideEncryption;
  revisionDestination: AutoExportRevisionDestinationEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoExportRevisionToS3RequestDetailsSchema: Schema<AutoExportRevisionToS3RequestDetails> =
  s.object<AutoExportRevisionToS3RequestDetails>(
    {
      encryption: s.optional(s.lazy(() => exportServerSideEncryptionSchema)),
      revisionDestination: autoExportRevisionDestinationEntrySchema,
      _keysMap: {
        encryption: "Encryption",
        revisionDestination: "RevisionDestination",
      },
    },
    { additionalProperties: s.json() },
  );
