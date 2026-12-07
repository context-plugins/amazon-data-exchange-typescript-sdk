import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lfTagSchema, type LfTag } from "./lf-tag.js";

export type DatabaseLfTagPolicyAndPermissions = {
  /** A list of LF-tag conditions that apply to database resources. */
  expression: LfTag[];
  /** The permissions granted to subscribers on database resources. */
  permissions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseLfTagPolicyAndPermissionsSchema: Schema<DatabaseLfTagPolicyAndPermissions> =
  s.object<DatabaseLfTagPolicyAndPermissions>(
    {
      expression: s.array(s.lazy(() => lfTagSchema)),
      permissions: s.array(s.string()),
      _keysMap: {
        expression: "Expression",
        permissions: "Permissions",
      },
    },
    { additionalProperties: s.json() },
  );
