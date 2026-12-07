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

export type ExportRevisionsToS3ResponseDetails = {
  /** The unique identifier for the data set associated with this export job. */
  dataSetId: string;
  encryption?: ExportServerSideEncryption;
  /** The destination in Amazon S3 where the revision is exported. */
  revisionDestinations: RevisionDestinationEntry[];
  /** The Amazon Resource Name (ARN) of the event action. */
  eventActionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportRevisionsToS3ResponseDetailsSchema: Schema<ExportRevisionsToS3ResponseDetails> =
  s.object<ExportRevisionsToS3ResponseDetails>(
    {
      dataSetId: s.string(),
      encryption: s.optional(s.lazy(() => exportServerSideEncryptionSchema)),
      revisionDestinations: s.array(s.lazy(() => revisionDestinationEntrySchema)),
      eventActionArn: s.optional(s.string()),
      _keysMap: {
        dataSetId: "DataSetId",
        encryption: "Encryption",
        revisionDestinations: "RevisionDestinations",
        eventActionArn: "EventActionArn",
      },
    },
    { additionalProperties: s.json() },
  );
