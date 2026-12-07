import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoExportRevisionToS3RequestDetailsSchema,
  type AutoExportRevisionToS3RequestDetails,
} from "./auto-export-revision-to-s3-request-details.js";

export type Action = {
  exportRevisionToS3?: AutoExportRevisionToS3RequestDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    exportRevisionToS3: s.optional(s.lazy(() => autoExportRevisionToS3RequestDetailsSchema)),
    _keysMap: {
      exportRevisionToS3: "ExportRevisionToS3",
    },
  },
  { additionalProperties: s.json() },
);
