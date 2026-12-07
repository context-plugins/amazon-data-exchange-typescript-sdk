import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DataAccessDetails = {
  /** A list of the key prefixes affected by this notification. This can have up to 50 entries. */
  keyPrefixes?: string[];
  /** A list of the keys affected by this notification. This can have up to 50 entries. */
  keys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataAccessDetailsSchema: Schema<S3DataAccessDetails> = s.object<S3DataAccessDetails>(
  {
    keyPrefixes: s.optional(s.array(s.string())),
    keys: s.optional(s.array(s.string())),
    _keysMap: {
      keyPrefixes: "KeyPrefixes",
      keys: "Keys",
    },
  },
  { additionalProperties: s.json() },
);
