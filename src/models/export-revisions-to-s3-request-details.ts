import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportServerSideEncryptionSchema,
  type ExportServerSideEncryption,
} from "./export-server-side-encryption.js";
import {
  revisionDestinationEntrySchema,
  type RevisionDestinationEntry,
} from "./revision-destination-entry.js";

export type ExportRevisionsToS3RequestDetails = {
  /** The unique identifier for the data set associated with this export job. */
  dataSetId: string;
  encryption?: ExportServerSideEncryption;
  /** The destination for the revision. */
  revisionDestinations: RevisionDestinationEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportRevisionsToS3RequestDetailsSchema: Schema<ExportRevisionsToS3RequestDetails> =
  s.object<ExportRevisionsToS3RequestDetails>(
    {
      dataSetId: s.string(),
      encryption: s.optional(s.lazy(() => exportServerSideEncryptionSchema)),
      revisionDestinations: s.array(s.lazy(() => revisionDestinationEntrySchema)),
      _keysMap: {
        dataSetId: "DataSetId",
        encryption: "Encryption",
        revisionDestinations: "RevisionDestinations",
      },
    },
    { additionalProperties: s.json() },
  );
