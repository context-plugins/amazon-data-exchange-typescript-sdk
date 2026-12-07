import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakeFormationTagPolicyDetails = {
  /** The underlying Glue database that the notification is referring to. */
  database?: string;
  /** The underlying Glue table that the notification is referring to. */
  table?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakeFormationTagPolicyDetailsSchema: Schema<LakeFormationTagPolicyDetails> =
  s.object<LakeFormationTagPolicyDetails>(
    {
      database: s.optional(s.string()),
      table: s.optional(s.string()),
      _keysMap: {
        database: "Database",
        table: "Table",
      },
    },
    { additionalProperties: s.json() },
  );
