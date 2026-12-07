import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchemaChangeDetails = {
  /** Name of the changing field. This value can be up to 255 characters long. */
  name: string;
  /** Is the field being added, removed, or modified? */
  type: string;
  /**
   * Description of what's changing about this field. This value can be up to 512 characters long.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaChangeDetailsSchema: Schema<SchemaChangeDetails> = s.object<SchemaChangeDetails>(
  {
    name: s.string(),
    type: s.string(),
    description: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
