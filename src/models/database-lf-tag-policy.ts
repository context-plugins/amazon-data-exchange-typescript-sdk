import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lfTagSchema, type LfTag } from "./lf-tag.js";

export type DatabaseLfTagPolicy = {
  /** A list of LF-tag conditions that apply to database resources. */
  expression: LfTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseLfTagPolicySchema: Schema<DatabaseLfTagPolicy> = s.object<DatabaseLfTagPolicy>(
  {
    expression: s.array(s.lazy(() => lfTagSchema)),
    _keysMap: {
      expression: "Expression",
    },
  },
  { additionalProperties: s.json() },
);
