import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaChangeDetailsSchema, type SchemaChangeDetails } from "./schema-change-details.js";

export type SchemaChangeRequestDetails = {
  /**
   * List of schema changes happening in the scope of this notification. This can have up to 100
   * entries.
   */
  changes?: SchemaChangeDetails[];
  /** A date in the future when the schema change is taking effect. */
  schemaChangeAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaChangeRequestDetailsSchema: Schema<SchemaChangeRequestDetails> =
  s.object<SchemaChangeRequestDetails>(
    {
      changes: s.optional(s.array(s.lazy(() => schemaChangeDetailsSchema))),
      schemaChangeAt: s.dateTime(),
      _keysMap: {
        changes: "Changes",
        schemaChangeAt: "SchemaChangeAt",
      },
    },
    { additionalProperties: s.json() },
  );
