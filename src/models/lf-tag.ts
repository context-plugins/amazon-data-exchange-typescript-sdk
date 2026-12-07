import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LfTag = {
  /** The key name for the LF-tag. */
  tagKey: string;
  /** A list of LF-tag values. */
  tagValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lfTagSchema: Schema<LfTag> = s.object<LfTag>(
  {
    tagKey: s.string(),
    tagValues: s.array(s.string()),
    _keysMap: {
      tagKey: "TagKey",
      tagValues: "TagValues",
    },
  },
  { additionalProperties: s.json() },
);
