import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lakeFormationDataPermissionDetailsSchema,
  type LakeFormationDataPermissionDetails,
} from "./lake-formation-data-permission-details.js";

export type LakeFormationDataPermissionAsset = {
  lakeFormationDataPermissionDetails: LakeFormationDataPermissionDetails;
  /** The data permission type. */
  lakeFormationDataPermissionType: string;
  /** The permissions granted to the subscribers on the resource. */
  permissions: string[];
  /**
   * The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke
   * permissions to AWS Lake Formation data permissions.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakeFormationDataPermissionAssetSchema: Schema<LakeFormationDataPermissionAsset> =
  s.object<LakeFormationDataPermissionAsset>(
    {
      lakeFormationDataPermissionDetails: lakeFormationDataPermissionDetailsSchema,
      lakeFormationDataPermissionType: s.string(),
      permissions: s.array(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        lakeFormationDataPermissionDetails: "LakeFormationDataPermissionDetails",
        lakeFormationDataPermissionType: "LakeFormationDataPermissionType",
        permissions: "Permissions",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
