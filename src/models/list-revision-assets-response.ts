import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetEntrySchema, type AssetEntry } from "./asset-entry.js";

export type ListRevisionAssetsResponse = {
  /** The asset objects listed by the request. */
  assets?: AssetEntry[];
  /** The token value retrieved from a previous call to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRevisionAssetsResponseSchema: Schema<ListRevisionAssetsResponse> =
  s.object<ListRevisionAssetsResponse>(
    {
      assets: s.optional(s.array(s.lazy(() => assetEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        assets: "Assets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
