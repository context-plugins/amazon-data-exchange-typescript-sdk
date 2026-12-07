import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lfTagPolicyDetailsSchema, type LfTagPolicyDetails } from "./lf-tag-policy-details.js";

export type LakeFormationDataPermissionDetails = {
  lfTagPolicy?: LfTagPolicyDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakeFormationDataPermissionDetailsSchema: Schema<LakeFormationDataPermissionDetails> =
  s.object<LakeFormationDataPermissionDetails>(
    {
      lfTagPolicy: s.optional(s.lazy(() => lfTagPolicyDetailsSchema)),
      _keysMap: {
        lfTagPolicy: "LFTagPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
