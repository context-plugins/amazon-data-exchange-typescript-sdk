import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetConfigurationSchema, type AssetConfiguration } from "./asset-configuration.js";
import { jobErrorSchema, type JobError } from "./job-error.js";
import { responseDetailsSchema, type ResponseDetails } from "./response-details.js";

export type CreateJobResponse = {
  /** The ARN for the job. */
  arn?: string;
  assetConfiguration?: AssetConfiguration;
  /** The date and time that the job was created, in ISO 8601 format. */
  createdAt?: Date;
  details?: ResponseDetails;
  /** The errors associated with jobs. */
  errors?: JobError[];
  /** The unique identifier for the job. */
  id?: string;
  /** The state of the job. */
  state?: string;
  /** The job type. */
  type?: string;
  /** The date and time that the job was last updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobResponseSchema: Schema<CreateJobResponse> = s.object<CreateJobResponse>(
  {
    arn: s.optional(s.string()),
    assetConfiguration: s.optional(s.lazy(() => assetConfigurationSchema)),
    createdAt: s.optional(s.dateTime()),
    details: s.optional(s.lazy(() => responseDetailsSchema)),
    errors: s.optional(s.array(s.lazy(() => jobErrorSchema))),
    id: s.optional(s.string()),
    state: s.optional(s.string()),
    type: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      assetConfiguration: "AssetConfiguration",
      createdAt: "CreatedAt",
      details: "Details",
      errors: "Errors",
      id: "Id",
      state: "State",
      type: "Type",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
