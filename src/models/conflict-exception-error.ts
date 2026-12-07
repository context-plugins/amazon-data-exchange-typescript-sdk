import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictExceptionError = {
  /**
   * The request couldn't be completed because it conflicted with the current state of the resource.
   */
  message: string;
  /** The unique identifier for the resource with the conflict. */
  resourceId?: string;
  /** The type of the resource with the conflict. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.string(),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    _keysMap: {
      message: "Message",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
    },
  },
  { additionalProperties: s.json() },
);
