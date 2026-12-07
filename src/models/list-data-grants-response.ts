import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataGrantSummaryEntrySchema, type DataGrantSummaryEntry } from "./data-grant-summary-entry.js";

export type ListDataGrantsResponse = {
  /** An object that contains a list of data grant information. */
  dataGrantSummaries?: DataGrantSummaryEntry[];
  /** The pagination token used to retrieve the next page of results for this operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataGrantsResponseSchema: Schema<ListDataGrantsResponse> = s.object<ListDataGrantsResponse>(
  {
    dataGrantSummaries: s.optional(s.array(s.lazy(() => dataGrantSummaryEntrySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dataGrantSummaries: "DataGrantSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
