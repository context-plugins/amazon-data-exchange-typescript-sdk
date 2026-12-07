import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lakeFormationTagPolicyDetailsSchema,
  type LakeFormationTagPolicyDetails,
} from "./lake-formation-tag-policy-details.js";
import {
  redshiftDataShareDetailsSchema,
  type RedshiftDataShareDetails,
} from "./redshift-data-share-details.js";
import { s3DataAccessDetailsSchema, type S3DataAccessDetails } from "./s3-data-access-details.js";

export type ScopeDetails = {
  /** Underlying LF resources that will be affected by this notification. */
  lakeFormationTagPolicies?: LakeFormationTagPolicyDetails[];
  /** Underlying Redshift resources that will be affected by this notification. */
  redshiftDataShares?: RedshiftDataShareDetails[];
  /** Underlying S3 resources that will be affected by this notification. */
  s3DataAccesses?: S3DataAccessDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeDetailsSchema: Schema<ScopeDetails> = s.object<ScopeDetails>(
  {
    lakeFormationTagPolicies: s.optional(s.array(s.lazy(() => lakeFormationTagPolicyDetailsSchema))),
    redshiftDataShares: s.optional(s.array(s.lazy(() => redshiftDataShareDetailsSchema))),
    s3DataAccesses: s.optional(s.array(s.lazy(() => s3DataAccessDetailsSchema))),
    _keysMap: {
      lakeFormationTagPolicies: "LakeFormationTagPolicies",
      redshiftDataShares: "RedshiftDataShares",
      s3DataAccesses: "S3DataAccesses",
    },
  },
  { additionalProperties: s.json() },
);
