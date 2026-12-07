import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobEntrySchema, type JobEntry } from "./job-entry.js";

export type ListJobsResponse = {
  /** The jobs listed by the request. */
  jobs?: JobEntry[];
  /** The token value retrieved from a previous call to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsResponseSchema: Schema<ListJobsResponse> = s.object<ListJobsResponse>(
  {
    jobs: s.optional(s.array(s.lazy(() => jobEntrySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      jobs: "Jobs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
