import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databaseLfTagPolicyAndPermissionsSchema,
  type DatabaseLfTagPolicyAndPermissions,
} from "./database-lf-tag-policy-and-permissions.js";
import {
  tableLfTagPolicyAndPermissionsSchema,
  type TableLfTagPolicyAndPermissions,
} from "./table-lf-tag-policy-and-permissions.js";

export type ImportAssetsFromLakeFormationTagPolicyRequestDetails = {
  /** The identifier for the AWS Glue Data Catalog. */
  catalogId: string;
  database?: DatabaseLfTagPolicyAndPermissions;
  table?: TableLfTagPolicyAndPermissions;
  /**
   * The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke
   * permissions of subscribers to AWS Lake Formation data permissions.
   */
  roleArn: string;
  /** The unique identifier for the data set associated with this import job. */
  dataSetId: string;
  /** The unique identifier for the revision associated with this import job. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importAssetsFromLakeFormationTagPolicyRequestDetailsSchema: Schema<ImportAssetsFromLakeFormationTagPolicyRequestDetails> =
  s.object<ImportAssetsFromLakeFormationTagPolicyRequestDetails>(
    {
      catalogId: s.string(),
      database: s.optional(s.lazy(() => databaseLfTagPolicyAndPermissionsSchema)),
      table: s.optional(s.lazy(() => tableLfTagPolicyAndPermissionsSchema)),
      roleArn: s.string(),
      dataSetId: s.string(),
      revisionId: s.string(),
      _keysMap: {
        catalogId: "CatalogId",
        database: "Database",
        table: "Table",
        roleArn: "RoleArn",
        dataSetId: "DataSetId",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
