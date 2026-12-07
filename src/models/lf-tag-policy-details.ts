import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lfResourceDetailsSchema, type LfResourceDetails } from "./lf-resource-details.js";

export type LfTagPolicyDetails = {
  /** The identifier for the AWS Glue Data Catalog. */
  catalogId: string;
  /** The resource type for which the LF-tag policy applies. */
  resourceType: string;
  resourceDetails: LfResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lfTagPolicyDetailsSchema: Schema<LfTagPolicyDetails> = s.object<LfTagPolicyDetails>(
  {
    catalogId: s.string(),
    resourceType: s.string(),
    resourceDetails: lfResourceDetailsSchema,
    _keysMap: {
      catalogId: "CatalogId",
      resourceType: "ResourceType",
      resourceDetails: "ResourceDetails",
    },
  },
  { additionalProperties: s.json() },
);
