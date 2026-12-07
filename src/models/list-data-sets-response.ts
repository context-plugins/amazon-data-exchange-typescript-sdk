import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetEntrySchema, type DataSetEntry } from "./data-set-entry.js";

export type ListDataSetsResponse = {
  /** The data set objects listed by the request. */
  dataSets?: DataSetEntry[];
  /** The token value retrieved from a previous call to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSetsResponseSchema: Schema<ListDataSetsResponse> = s.object<ListDataSetsResponse>(
  {
    dataSets: s.optional(s.array(s.lazy(() => dataSetEntrySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dataSets: "DataSets",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
