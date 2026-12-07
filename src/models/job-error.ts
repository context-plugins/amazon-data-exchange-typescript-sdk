import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsSchema, type Details } from "./details.js";

export type JobError = {
  /** The code for the job error. */
  code: string;
  details?: Details;
  /** The name of the limit that was reached. */
  limitName?: string;
  /** The value of the exceeded limit. */
  limitValue?: number;
  /** The message related to the job error. */
  message: string;
  /** The unique identifier for the resource related to the error. */
  resourceId?: string;
  /** The type of resource related to the error. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobErrorSchema: Schema<JobError> = s.object<JobError>(
  {
    code: s.string(),
    details: s.optional(s.lazy(() => detailsSchema)),
    limitName: s.optional(s.string()),
    limitValue: s.optional(s.float64()),
    message: s.string(),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      details: "Details",
      limitName: "LimitName",
      limitValue: "LimitValue",
      message: "Message",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
    },
  },
  { additionalProperties: s.json() },
);
