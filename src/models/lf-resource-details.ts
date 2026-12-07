import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { databaseLfTagPolicySchema, type DatabaseLfTagPolicy } from "./database-lf-tag-policy.js";
import { tableLfTagPolicySchema, type TableLfTagPolicy } from "./table-lf-tag-policy.js";

export type LfResourceDetails = {
  database?: DatabaseLfTagPolicy;
  table?: TableLfTagPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lfResourceDetailsSchema: Schema<LfResourceDetails> = s.object<LfResourceDetails>(
  {
    database: s.optional(s.lazy(() => databaseLfTagPolicySchema)),
    table: s.optional(s.lazy(() => tableLfTagPolicySchema)),
    _keysMap: {
      database: "Database",
      table: "Table",
    },
  },
  { additionalProperties: s.json() },
);
