import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revisionEntrySchema, type RevisionEntry } from "./revision-entry.js";

export type ListDataSetRevisionsResponse = {
  /** The token value retrieved from a previous call to access the next page of results. */
  nextToken?: string;
  /** The asset objects listed by the request. */
  revisions?: RevisionEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSetRevisionsResponseSchema: Schema<ListDataSetRevisionsResponse> =
  s.object<ListDataSetRevisionsResponse>(
    {
      nextToken: s.optional(s.string()),
      revisions: s.optional(s.array(s.lazy(() => revisionEntrySchema))),
      _keysMap: {
        nextToken: "NextToken",
        revisions: "Revisions",
      },
    },
    { additionalProperties: s.json() },
  );
