import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  receivedDataGrantSummariesEntrySchema,
  type ReceivedDataGrantSummariesEntry,
} from "./received-data-grant-summaries-entry.js";

export type ListReceivedDataGrantsResponse = {
  /** An object that contains a list of received data grant information. */
  dataGrantSummaries?: ReceivedDataGrantSummariesEntry[];
  /** The pagination token used to retrieve the next page of results for this operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReceivedDataGrantsResponseSchema: Schema<ListReceivedDataGrantsResponse> =
  s.object<ListReceivedDataGrantsResponse>(
    {
      dataGrantSummaries: s.optional(s.array(s.lazy(() => receivedDataGrantSummariesEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dataGrantSummaries: "DataGrantSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
